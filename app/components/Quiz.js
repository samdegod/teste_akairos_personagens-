"use client";

import { useEffect, useState } from "react";
import { QUESTIONS, RESULTS, calculateResult } from "./quizData";

const TOTAL_STEPS = QUESTIONS.length;

function getUtmParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_medium: params.get("utm_medium") || "",
  };
}

function trackPixel(eventName) {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", eventName);
  }
}

async function sendLead(payload) {
  try {
    await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    // Falha silenciosa: não travamos a experiência do usuário
    // por causa de um erro de rede na captura.
    console.error("Erro ao enviar lead:", err);
  }
}

export default function Quiz() {
  const [step, setStep] = useState("intro"); // intro | 0..N-1 | gate | loading | result
  const [answerKeys, setAnswerKeys] = useState([]);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [formError, setFormError] = useState("");
  const [resultKey, setResultKey] = useState(null);
  const [utm, setUtm] = useState({});

  useEffect(() => {
    setUtm(getUtmParams());
  }, []);

  function startQuiz() {
    trackPixel("InitiateCheckout");
    setStep(0);
  }

  function answerQuestion(key) {
    const updated = [...answerKeys, key];
    setAnswerKeys(updated);
    if (step + 1 < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      setStep("gate");
    }
  }

  function validateWhatsapp(value) {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 13;
  }

  async function handleGateSubmit(e) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setFormError("Digite seu nome.");
      return;
    }
    if (!validateWhatsapp(whatsapp)) {
      setFormError("Digite um WhatsApp válido, com DDD.");
      return;
    }
    setFormError("");

    const computedResult = calculateResult(answerKeys);
    setResultKey(computedResult);

    // Envia o lead imediatamente, mesmo antes de mostrar o resultado —
    // assim capturamos quem preencher o formulário mesmo se fechar a aba depois.
    sendLead({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      status: "gate_preenchido",
      resultado: RESULTS[computedResult].name,
      respostas: answerKeys.join(", "),
      ...utm,
    });

    trackPixel("Lead");
    setStep("loading");

    setTimeout(() => {
      setStep("result");
    }, 2200);
  }

  function handleWhatsappClick() {
    trackPixel("Contact");
    sendLead({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      status: "cta_clicado",
      resultado: RESULTS[resultKey].name,
      respostas: answerKeys.join(", "),
      ...utm,
    });

    const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
    const firstName = name.trim().split(" ")[0];
    const msg = encodeURIComponent(
      `Oi! Sou ${firstName}, fiz o teste e meu resultado foi "${RESULTS[resultKey].name}". Quero saber mais sobre a terapia.`
    );
    window.location.href = `https://wa.me/${phone}?text=${msg}`;
  }

  // ----- INTRO -----
  if (step === "intro") {
    return (
      <div className="screen">
        <div className="container">
          <span className="eyebrow">Teste rápido · 2 minutos</span>
          <h1>Com qual personagem bíblico você mais se parece agora?</h1>
          <p>
            Responda 6 perguntas rápidas e descubra qual história bíblica
            reflete o momento que você está vivendo — e o que ela pode
            revelar sobre você.
          </p>
          <button className="btn" onClick={startQuiz}>
            Começar o teste
          </button>
        </div>
      </div>
    );
  }

  // ----- PERGUNTAS -----
  if (typeof step === "number") {
    const q = QUESTIONS[step];
    const progress = ((step + 1) / TOTAL_STEPS) * 100;
    return (
      <div className="screen">
        <div className="container">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="eyebrow">
            Pergunta {step + 1} de {TOTAL_STEPS}
          </span>
          <h2>{q.question}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                className="option"
                onClick={() => answerQuestion(opt.key)}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ----- GATE (captura de dados) -----
  if (step === "gate") {
    return (
      <div className="screen">
        <div className="container">
          <span className="eyebrow">Quase lá</span>
          <h2>Seu resultado está pronto.</h2>
          <p>Para onde enviamos?</p>
          <form
            onSubmit={handleGateSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", alignItems: "center" }}
          >
            <input
              type="text"
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Seu WhatsApp com DDD"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            {formError ? <span className="error-text">{formError}</span> : null}
            <button className="btn" type="submit">
              Ver meu resultado
            </button>
          </form>
          <span className="footer-note">
            Seus dados são usados apenas para enviar seu resultado e, se você
            quiser, conversar sobre terapia.
          </span>
        </div>
      </div>
    );
  }

  // ----- LOADING -----
  if (step === "loading") {
    return (
      <div className="screen">
        <div className="container">
          <div className="spinner" />
          <p>Calculando seu resultado...</p>
        </div>
      </div>
    );
  }

  // ----- RESULTADO + CLÍNICA + CTA -----
  if (step === "result" && resultKey) {
    const result = RESULTS[resultKey];
    const firstName = name.trim().split(" ")[0];
    return (
      <div className="screen">
        <div className="container">
          <div className="card">
            <span className="eyebrow">Seu resultado, {firstName}</span>
            <h1>Você é {result.name}</h1>
            <div className="divider" style={{ margin: "12px auto" }} />
            <p style={{ fontStyle: "italic" }}>{result.reference}</p>
            <p style={{ marginTop: 16 }}>{result.validation}</p>
          </div>

          <div className="card" style={{ marginTop: 8 }}>
            <span className="eyebrow">Espaço Akairos</span>
            <h2>Eu sou Gisele Campos, cristã, formada em psicologia e trabalho nessa área.</h2>
            <p style={{ marginTop: 12 }}>
              Ajudo {result.bridge}, através de terapia online que não separa
              sua fé de quem você é — e não julga o que você sente.
            </p>
            <p style={{ marginTop: 8 }}>
              Se o que você leu acima fez sentido, eu adoraria te ouvir.
            </p>
          </div>

          <button className="btn btn-whatsapp" onClick={handleWhatsappClick}>
            Quero conversar no WhatsApp
          </button>
        </div>
      </div>
    );
  }

  return null;
}
