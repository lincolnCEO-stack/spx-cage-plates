"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

const PlateLayout = dynamic(() => import("@/components/PlateLayout"), { ssr: false });

/* ─────────────────────────────────────────────────────────────
   Pure HTML string builder — used by html2canvas off-screen
───────────────────────────────────────────────────────────── */
function buildPlateHTML(cgText: string, serial: number, dateStr: string): string {
  return `
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body, div, span, p, ul, li { font-family: 'Inter', Arial, sans-serif; }
</style>
<div style="width:794px;height:1123px;background:#fff;position:relative;overflow:hidden;font-family:'Inter',Arial,sans-serif;color:#000;">

  <!-- Header wave -->
  <div style="position:absolute;top:0;left:0;width:100%;height:165px;background:#D3D3D3;clip-path:ellipse(105% 100% at 50% 0%);z-index:1;"></div>

  <!-- Header content -->
  <div style="position:absolute;top:0;left:0;width:100%;height:130px;display:flex;align-items:center;padding-left:32px;z-index:2;">
    <div style="margin-right:28px;flex-shrink:0;">
      <div style="font-weight:900;font-style:italic;font-size:54px;line-height:1;color:#000;letter-spacing:-2px;">SPX</div>
      <div style="display:flex;gap:3px;margin-top:3px;">
        <div style="width:40px;height:5px;background:#000;"></div>
        <div style="width:13px;height:5px;background:#E31837;"></div>
        <div style="width:24px;height:5px;background:#000;"></div>
      </div>
      <div style="font-size:11px;font-weight:700;letter-spacing:3px;color:#000;margin-top:4px;">EXPRESS</div>
    </div>
    <div style="flex:1;text-align:center;font-size:54px;font-weight:800;color:#000;letter-spacing:-1px;padding-right:40px;">
      QR Code Shopee
    </div>
  </div>

  <!-- Divider + Favor não remover -->
  <div style="position:absolute;top:172px;left:0;width:100%;z-index:2;">
    <div style="border-top:1.5px solid #b0b0b0;margin:0 28px;"></div>
    <p style="text-align:center;font-size:34px;font-weight:500;color:#111;margin:16px 0;">Favor não remover.</p>
    <div style="border-top:1.5px solid #b0b0b0;margin:0 28px;"></div>
  </div>

  <!-- Body columns -->
  <div style="position:absolute;top:272px;left:20px;right:20px;bottom:60px;display:flex;gap:16px;z-index:2;">

    <!-- Left column -->
    <div style="width:300px;flex-shrink:0;">
      <div style="background:#D3D3D3;border-radius:6px;padding:7px 14px;margin-bottom:10px;">
        <span style="font-size:21px;font-weight:700;">O que fazer se:</span>
      </div>
      <ul style="margin:0 0 18px 0;padding:0 0 0 18px;list-style-type:disc;">
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Essa gaiola estiver ocupada sistemicamente? Informe o CG ao COP.</li>
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Se você encontrar essa placa no chão? Leve ao COP.</li>
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Se o <strong>QR code</strong> estiver rasgado, manchado ou rasurado? Informe o CG ou leve a gaiola ao COP.</li>
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Se o <strong>QR code</strong> apresentar erro na leitura? Informe o CG ao COP.</li>
      </ul>
      <div style="background:#D3D3D3;border-radius:6px;padding:7px 14px;margin-bottom:10px;">
        <span style="font-size:21px;font-weight:700;">Orientações:</span>
      </div>
      <ul style="margin:0;padding:0 0 0 18px;list-style-type:disc;">
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Não imprima essa etiqueta por conta própria, essa ação pode gerar duplicidade.</li>
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Não cole nada sobre essa placa.</li>
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Não arranque essa placa em nenhuma hipótese, ela está vinculada exclusivamente a essa gaiola.</li>
        <li style="font-size:15px;line-height:1.5;margin-bottom:9px;">Cuidado ao transportar essa gaiola.</li>
      </ul>
    </div>

    <!-- Right column -->
    <div style="flex:1;display:flex;flex-direction:column;">
      <p style="font-size:16px;font-weight:500;margin:0 0 8px 4px;">Não cole nada acima do QR code.</p>
      <div style="flex:1;border:4px solid #808080;border-radius:8px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px;">
        <div style="width:100%;display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:9px;color:#888;">${dateStr}</span>
          <span style="font-size:9px;color:#888;">Gestão de Gaiolas - v6.2 Elegant Edition</span>
        </div>
        <div style="font-size:68px;font-weight:900;color:#000;letter-spacing:-2px;line-height:1;text-align:center;margin-bottom:10px;">
          ${cgText}
        </div>
        <canvas id="qr-canvas"></canvas>
        <div style="font-size:28px;font-weight:700;color:#000;margin-top:12px;letter-spacing:1px;">
          SERIAL: ${serial}
        </div>
        <div style="width:100%;margin-top:8px;">
          <span style="font-size:8px;color:#999;">file:///C:/Users/SEAOps/Desktop/GESTÃO DE GAIOLAS</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div style="position:absolute;bottom:0;left:0;width:100%;height:58px;background:#D3D3D3;display:flex;align-items:center;justify-content:center;z-index:2;">
    <span style="font-size:22px;font-weight:600;color:#000;">Lembre-se: Segurança em primeiro lugar.</span>
  </div>
</div>
`;
}

/* ─────────────────────────────────────────────────────────────
   Main Page
───────────────────────────────────────────────────────────── */
export default function Home() {
  const [startCG, setStartCG] = useState(515);
  const [endCG, setEndCG] = useState(520);
  const [startSerial, setStartSerial] = useState(500);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");

  // Responsive preview scale
  const previewWrapperRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(0.5);

  useEffect(() => {
    if (!previewWrapperRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setPreviewScale(w / 794);
    });
    ro.observe(previewWrapperRef.current);
    return () => ro.disconnect();
  }, []);

  const totalPlates = Math.max(0, endCG - startCG + 1);

  /* ── PDF Generation ── */
  const handleGenerate = useCallback(async () => {
    if (totalPlates <= 0) return;
    if (totalPlates > 500) {
      alert("Máximo de 500 placas por geração para garantir estabilidade do navegador.");
      return;
    }

    setGenerating(true);
    setProgress(0);
    setProgressLabel("Carregando bibliotecas…");

    try {
      const [{ default: jsPDF }, { default: html2canvas }, QRCode] = await Promise.all([
        import("jspdf"),
        import("html2canvas"),
        import("qrcode"),
      ]);

      const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: "a4" });
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const dateStr = new Date().toLocaleDateString("pt-BR");

      for (let i = 0; i < totalPlates; i++) {
        const cgNum = startCG + i;
        const serial = startSerial + i;
        const cgText = `CG${cgNum}`;

        setProgressLabel(`Renderizando ${cgText} (${i + 1} de ${totalPlates})…`);

        // Off-screen container
        const wrap = document.createElement("div");
        wrap.style.cssText =
          "position:fixed;top:-10000px;left:-10000px;width:794px;height:1123px;overflow:hidden;";
        wrap.innerHTML = buildPlateHTML(cgText, serial, dateStr);
        document.body.appendChild(wrap);

        // Render QR Code into the canvas element inside the HTML
        const qrCanvas = wrap.querySelector<HTMLCanvasElement>("#qr-canvas");
        if (qrCanvas) {
          await QRCode.toCanvas(qrCanvas, cgText, {
            errorCorrectionLevel: "H",
            margin: 2,
            width: 320,
            color: { dark: "#000000", light: "#ffffff" },
          });
        }

        // Capture at 3× scale for high DPI
        const captured = await html2canvas(wrap, {
          scale: 3,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
          width: 794,
          height: 1123,
          windowWidth: 794,
          windowHeight: 1123,
        });

        const imgData = captured.toDataURL("image/jpeg", 0.98);
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, 0, pdfW, pdfH);

        document.body.removeChild(wrap);
        setProgress(Math.round(((i + 1) / totalPlates) * 100));

        // Yield to keep the browser responsive
        await new Promise<void>((r) => requestAnimationFrame(() => r()));
      }

      setProgressLabel("Salvando PDF…");
      pdf.save(`SPX_Placas_CG${startCG}-CG${endCG}_Serial${startSerial}-${startSerial + totalPlates - 1}.pdf`);

    } catch (err) {
      console.error(err);
      alert("Erro ao gerar o PDF. Verifique o console para detalhes.");
    } finally {
      setGenerating(false);
      setProgress(0);
      setProgressLabel("");
    }
  }, [startCG, endCG, startSerial, totalPlates]);

  /* ── Derived preview values ── */
  const previewCG = startCG;
  const previewSerial = startSerial;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0d0d1a 0%,#141428 50%,#0f1f3d 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* ══ TOP NAV BAR ══ */}
      <header
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(16px)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "0 32px",
            height: 68,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* SPX logo */}
          <div style={{ flexShrink: 0 }}>
            <div style={{ fontWeight: 900, fontStyle: "italic", fontSize: 30, color: "#fff", letterSpacing: -1, lineHeight: 1 }}>
              SPX
            </div>
            <div style={{ display: "flex", gap: 3, marginTop: 2 }}>
              <div style={{ width: 24, height: 4, background: "#fff" }} />
              <div style={{ width: 8, height: 4, background: "#E31837" }} />
              <div style={{ width: 16, height: 4, background: "#fff" }} />
            </div>
            <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: 3, color: "#aaa", marginTop: 2 }}>EXPRESS</div>
          </div>

          <div style={{ width: 1, height: 40, background: "rgba(255,255,255,0.15)" }} />

          <div>
            <h1 style={{ color: "#fff", fontSize: 18, fontWeight: 700, margin: 0, lineHeight: 1.2 }}>
              Mass Cage Plate Printing System
            </h1>
            <p style={{ color: "#888", fontSize: 12, margin: "4px 0 0", lineHeight: 1 }}>
              Gestão de Gaiolas — SPX Express Operations
            </p>
          </div>

          <div style={{ marginLeft: "auto" }}>
            <span
              style={{
                fontSize: 11,
                padding: "4px 12px",
                borderRadius: 20,
                fontWeight: 600,
                background: "rgba(227,24,55,0.15)",
                color: "#E31837",
                border: "1px solid rgba(227,24,55,0.3)",
              }}
            >
              v6.2 Elegant Edition
            </span>
          </div>
        </div>
      </header>

      {/* ══ BODY ══ */}
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "40px 32px",
          display: "grid",
          gridTemplateColumns: "400px 1fr",
          gap: 36,
          alignItems: "start",
        }}
      >
        {/* ━━━━━━━━━━━━━━━━━━━━━━━━
            LEFT — CONTROL PANEL
        ━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Main card */}
          <div
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: 28,
              backdropFilter: "blur(12px)",
            }}
          >
            <h2
              style={{
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                margin: "0 0 24px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#E31837",
                  display: "inline-block",
                  boxShadow: "0 0 6px #E31837",
                }}
              />
              Parâmetros de Impressão
            </h2>

            {/* ── Inputs ── */}
            {[
              {
                id: "input-start-cg",
                label: "Número CG Inicial",
                hint: 'Ex: 515 → gera "CG515"',
                value: startCG,
                onChange: (v: number) => setStartCG(v),
              },
              {
                id: "input-end-cg",
                label: "Número CG Final",
                hint: 'Ex: 520 → gera "CG520"',
                value: endCG,
                onChange: (v: number) => setEndCG(v),
              },
              {
                id: "input-start-serial",
                label: "Número Serial Inicial",
                hint: 'Ex: 500 → exibe "SERIAL: 500"',
                value: startSerial,
                onChange: (v: number) => setStartSerial(v),
              },
            ].map((field) => (
              <div key={field.id} style={{ marginBottom: 18 }}>
                <label
                  htmlFor={field.id}
                  style={{ display: "block", color: "#ccc", fontSize: 13, fontWeight: 500, marginBottom: 7 }}
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="number"
                  min={0}
                  value={field.value}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.07)",
                    border: "1.5px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    padding: "12px 16px",
                    color: "#fff",
                    fontSize: 22,
                    fontWeight: 700,
                    fontFamily: "monospace",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#E31837")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
                />
                <span style={{ color: "#666", fontSize: 11, marginTop: 4, display: "block" }}>
                  {field.hint}
                </span>
              </div>
            ))}

            {/* Summary badge */}
            <div
              style={{
                background: "rgba(227,24,55,0.08)",
                border: "1px solid rgba(227,24,55,0.2)",
                borderRadius: 12,
                padding: "14px 18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 4,
              }}
            >
              <div>
                <div style={{ color: "#aaa", fontSize: 12 }}>Total de placas</div>
                <div style={{ color: "#888", fontSize: 11, marginTop: 2 }}>
                  CG{startCG} → CG{endCG} · Serial {startSerial} → {startSerial + Math.max(0, totalPlates - 1)}
                </div>
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#E31837", lineHeight: 1 }}>
                {totalPlates > 0 ? totalPlates : "—"}
              </div>
            </div>

            {/* Progress */}
            {generating && (
              <div style={{ marginTop: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: "#aaa", fontSize: 12 }}>{progressLabel}</span>
                  <span style={{ color: "#E31837", fontSize: 12, fontWeight: 700 }}>{progress}%</span>
                </div>
                <div
                  style={{
                    height: 8,
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: 4,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${progress}%`,
                      background: "linear-gradient(90deg,#E31837,#ff5c7a)",
                      borderRadius: 4,
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Generate button */}
            <button
              id="btn-generate-pdf"
              onClick={handleGenerate}
              disabled={generating || totalPlates <= 0}
              style={{
                width: "100%",
                marginTop: 22,
                padding: "16px 0",
                borderRadius: 14,
                border: "none",
                fontFamily: "inherit",
                fontSize: 15,
                fontWeight: 700,
                color: "#fff",
                cursor: generating || totalPlates <= 0 ? "not-allowed" : "pointer",
                background:
                  generating || totalPlates <= 0
                    ? "rgba(255,255,255,0.08)"
                    : "linear-gradient(135deg,#E31837 0%,#c0102a 100%)",
                opacity: generating || totalPlates <= 0 ? 0.55 : 1,
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow:
                  generating || totalPlates <= 0
                    ? "none"
                    : "0 4px 24px rgba(227,24,55,0.4)",
                letterSpacing: 0.3,
              }}
            >
              {generating ? (
                <>
                  <svg
                    style={{ animation: "spin 0.8s linear infinite" }}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                  Gerando PDF…
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Gerar e Baixar PDF das Placas
                </>
              )}
            </button>
          </div>

          {/* Feature pills */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { icon: "⬛", title: "QR Alto Contraste", desc: "Nível H de correção" },
              { icon: "🖨️", title: "Alta DPI (3×)", desc: "Leitura garantida" },
              { icon: "⚡", title: "100% Client-Side", desc: "Sem servidor" },
              { icon: "📄", title: "A4 Estrito", desc: "1 placa por página" },
            ].map((c) => (
              <div
                key={c.title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 12,
                  padding: "14px 14px",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 4 }}>{c.icon}</div>
                <div style={{ color: "#ddd", fontSize: 12, fontWeight: 600 }}>{c.title}</div>
                <div style={{ color: "#666", fontSize: 11, marginTop: 2 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━
            RIGHT — LIVE PREVIEW
        ━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 16,
            }}
          >
            <h2 style={{ color: "#fff", fontSize: 15, fontWeight: 600, margin: 0 }}>
              Pré-visualização em Tempo Real
            </h2>
            <span
              style={{
                fontSize: 10,
                padding: "3px 10px",
                borderRadius: 20,
                fontWeight: 700,
                background: "rgba(34,197,94,0.15)",
                color: "#22c55e",
                border: "1px solid rgba(34,197,94,0.3)",
                letterSpacing: 1,
              }}
            >
              ● LIVE
            </span>
          </div>

          {/* Outer card */}
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20,
              padding: 20,
            }}
          >
            {/* Preview viewport — maintains A4 aspect ratio */}
            <div
              ref={previewWrapperRef}
              style={{
                width: "100%",
                aspectRatio: "794 / 1123",
                position: "relative",
                overflow: "hidden",
                borderRadius: 10,
                boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
                background: "#f0f0f0",
              }}
            >
              {/* The plate is 794×1123px, scaled to fill wrapper */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 794,
                  height: 1123,
                  transformOrigin: "top left",
                  transform: `scale(${previewScale})`,
                }}
              >
                <PlateLayout cgNumber={previewCG} serial={previewSerial} />
              </div>
            </div>

            <p
              style={{
                color: "#666",
                fontSize: 12,
                marginTop: 14,
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              Mostrando <strong style={{ color: "#aaa" }}>CG{previewCG}</strong> · Serial{" "}
              <strong style={{ color: "#aaa" }}>{previewSerial}</strong> — 1ª página do PDF.
              <br />O QR code é funcional — escaneie para verificar o conteúdo.
            </p>
          </div>
        </div>
      </div>

      {/* Spinner keyframe (inline global) */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { opacity: 0.4; }
      `}</style>
    </main>
  );
}
