"use client";

import { useEffect, useRef } from "react";
import QRCode from "qrcode";

interface PlateLayoutProps {
  cgNumber: number;
  serial: number;
}

export default function PlateLayout({ cgNumber, serial }: PlateLayoutProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cgText = `CG${cgNumber}`;

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, cgText, {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 300,
      color: { dark: "#000000", light: "#ffffff" },
    }).catch(console.error);
  }, [cgText]);

  const today = new Date().toLocaleDateString("pt-BR");

  return (
    <div
      style={{
        width: 794,
        height: 1123,
        background: "#ffffff",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', Arial, sans-serif",
        color: "#000",
      }}
    >
      {/* ── HEADER WAVE ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 165,
          background: "#D3D3D3",
          clipPath: "ellipse(105% 100% at 50% 0%)",
          zIndex: 1,
        }}
      />

      {/* ── HEADER CONTENT ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 130,
          display: "flex",
          alignItems: "center",
          paddingLeft: 32,
          zIndex: 2,
        }}
      >
        {/* SPX Logo */}
        <div style={{ marginRight: 28, flexShrink: 0 }}>
          <div
            style={{
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: 54,
              lineHeight: 1,
              color: "#000",
              letterSpacing: -2,
            }}
          >
            SPX
          </div>
          <div style={{ display: "flex", gap: 3, marginTop: 3 }}>
            <div style={{ width: 40, height: 5, background: "#000" }} />
            <div style={{ width: 13, height: 5, background: "#E31837" }} />
            <div style={{ width: 24, height: 5, background: "#000" }} />
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 3,
              color: "#000",
              marginTop: 4,
            }}
          >
            EXPRESS
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: 54,
            fontWeight: 800,
            color: "#000",
            letterSpacing: -1,
            paddingRight: 40,
          }}
        >
          QR Code Shopee
        </div>
      </div>

      {/* ── DIVIDER + "Favor não remover." ── */}
      <div
        style={{
          position: "absolute",
          top: 172,
          left: 0,
          width: "100%",
          zIndex: 2,
        }}
      >
        <div style={{ borderTop: "1.5px solid #b0b0b0", margin: "0 28px" }} />
        <p
          style={{
            textAlign: "center",
            fontSize: 34,
            fontWeight: 500,
            color: "#111",
            margin: "16px 0",
          }}
        >
          Favor não remover.
        </p>
        <div style={{ borderTop: "1.5px solid #b0b0b0", margin: "0 28px" }} />
      </div>

      {/* ── BODY (two columns) ── */}
      <div
        style={{
          position: "absolute",
          top: 272,
          left: 20,
          right: 20,
          bottom: 60,
          display: "flex",
          gap: 16,
          zIndex: 2,
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ width: 300, flexShrink: 0 }}>
          {/* Pill 1 */}
          <div
            style={{
              background: "#D3D3D3",
              borderRadius: 6,
              padding: "7px 14px",
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 21, fontWeight: 700 }}>O que fazer se:</span>
          </div>

          <ul
            style={{
              margin: "0 0 18px 0",
              padding: "0 0 0 18px",
              listStyleType: "disc",
            }}
          >
            {[
              "Essa gaiola estiver ocupada sistemicamente? Informe o CG ao COP.",
              "Se você encontrar essa placa no chão? Leve ao COP.",
              null, // special item with bold
              null, // special item with bold
            ].map((item, i) => {
              if (i === 2) {
                return (
                  <li key={i} style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 9 }}>
                    Se o <strong>QR code</strong> estiver rasgado, manchado ou rasurado? Informe o CG ou leve a gaiola ao COP.
                  </li>
                );
              }
              if (i === 3) {
                return (
                  <li key={i} style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 9 }}>
                    Se o <strong>QR code</strong> apresentar erro na leitura? Informe o CG ao COP.
                  </li>
                );
              }
              return (
                <li key={i} style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 9 }}>
                  {item}
                </li>
              );
            })}
          </ul>

          {/* Pill 2 */}
          <div
            style={{
              background: "#D3D3D3",
              borderRadius: 6,
              padding: "7px 14px",
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 21, fontWeight: 700 }}>Orientações:</span>
          </div>

          <ul style={{ margin: 0, padding: "0 0 0 18px", listStyleType: "disc" }}>
            {[
              "Não imprima essa etiqueta por conta própria, essa ação pode gerar duplicidade.",
              "Não cole nada sobre essa placa.",
              "Não arranque essa placa em nenhuma hipótese, ela está vinculada exclusivamente a essa gaiola.",
              "Cuidado ao transportar essa gaiola.",
            ].map((item, i) => (
              <li key={i} style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 9 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <p style={{ fontSize: 16, fontWeight: 500, margin: "0 0 8px 4px" }}>
            Não cole nada acima do QR code.
          </p>

          {/* QR Box */}
          <div
            style={{
              flex: 1,
              border: "4px solid #808080",
              borderRadius: 8,
              background: "#fff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 10px 10px",
            }}
          >
            {/* Top meta row */}
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 9, color: "#888" }}>{today}</span>
              <span style={{ fontSize: 9, color: "#888" }}>
                Gestão de Gaiolas - v6.2 Elegant Edition
              </span>
            </div>

            {/* CG Number */}
            <div
              style={{
                fontSize: 68,
                fontWeight: 900,
                color: "#000",
                letterSpacing: -2,
                lineHeight: 1,
                textAlign: "center",
                marginBottom: 10,
              }}
            >
              {cgText}
            </div>

            {/* QR Code */}
            <canvas
              ref={canvasRef}
              style={{ display: "block", imageRendering: "pixelated" }}
            />

            {/* Serial */}
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#000",
                marginTop: 12,
                letterSpacing: 1,
              }}
            >
              SERIAL: {serial}
            </div>

            {/* Bottom micro-text */}
            <div style={{ width: "100%", marginTop: 8 }}>
              <span style={{ fontSize: 8, color: "#999" }}>
                file:///C:/Users/SEAOps/Desktop/GESTÃO DE GAIOLAS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 58,
          background: "#D3D3D3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 600, color: "#000" }}>
          Lembre-se: Segurança em primeiro lugar.
        </span>
      </div>
    </div>
  );
}
