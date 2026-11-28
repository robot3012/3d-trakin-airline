import * as THREE from 'three';

function makeCanvasTexture(width, height, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

export function createRunwayTexture() {
  return makeCanvasTexture(2048, 512, (ctx, w, h) => {
    // Rich dark asphalt base
    ctx.fillStyle = '#1e242d';
    ctx.fillRect(0, 0, w, h);

    // Subtle asphalt grain noise
    for (let i = 0; i < 16000; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const v = 26 + Math.floor(Math.random() * 20);
      ctx.fillStyle = `rgb(${v},${v + 3},${v + 7})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Tire skid marks at touchdown zones
    const drawSkids = (cx) => {
      const grad = ctx.createRadialGradient(cx, h / 2, 10, cx, h / 2, 160);
      grad.addColorStop(0, 'rgba(8, 10, 14, 0.72)');
      grad.addColorStop(1, 'rgba(8, 10, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 180, h * 0.25, 360, h * 0.5);
    };
    drawSkids(w * 0.2);
    drawSkids(w * 0.8);

    // Franja lateral (Runway Side Stripes — bold crisp white edge lines)
    ctx.fillStyle = '#eef4fa';
    ctx.fillRect(10, 22, w - 20, 12);
    ctx.fillRect(10, h - 34, w - 20, 12);

    // =========================================================================
    // WEST END (16L): SEÑAL ANTERIOR AL UMBRAL + UMBRAL DE DESPLAZAMIENTO
    // =========================================================================
    // White pre-threshold centerline arrows (Señal anterior al umbral: → →)
    const drawWhiteArrow = (ax, ay) => {
      ctx.fillStyle = '#eef4fa';
      ctx.fillRect(ax, ay - 6, 42, 12);
      ctx.beginPath();
      ctx.moveTo(ax + 38, ay - 22);
      ctx.lineTo(ax + 64, ay);
      ctx.lineTo(ax + 38, ay + 22);
      ctx.closePath();
      ctx.fill();
    };
    drawWhiteArrow(22, h / 2);
    drawWhiteArrow(102, h / 2);

    // Lateral pre-threshold arrowheads pointing at the displaced threshold bar
    for (const ay of [112, h - 112]) {
      ctx.beginPath();
      ctx.moveTo(156, ay - 14);
      ctx.lineTo(182, ay);
      ctx.lineTo(156, ay + 14);
      ctx.closePath();
      ctx.fill();
    }

    // Barra transversal blanca del Umbral de Desplazamiento (Displaced Threshold Bar)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(190, 34, 18, h - 68);

    // Umbral (Threshold piano keys) — West (displaced at x = 220) & East (standard at w - 98)
    const drawThreshold = (startX) => {
      const stripes = 8;
      const stripeH = 26;
      const gap = 20;
      const totalH = stripes * stripeH + (stripes - 1) * gap;
      const y0 = (h - totalH) / 2;
      ctx.fillStyle = '#eef4fa';
      for (let i = 0; i < stripes; i++) {
        ctx.fillRect(startX, y0 + i * (stripeH + gap), 68, stripeH);
      }
    };
    drawThreshold(220);
    drawThreshold(w - 98);

    // Designador de pista: 16L / 34R
    ctx.fillStyle = '#eef4fa';
    ctx.font = 'bold 74px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.save();
    ctx.translate(338, h / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillText('16L', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(w - 154, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('34R', 0, 0);
    ctx.restore();

    // ICAO Precision Touchdown Zone Markings in exact order from each threshold inward:
    //   3 rayas  ->  PUNTO DE VISADA (LA GRANDE)  ->  2 rayas  ->  1 raya
    const drawStripesPair = (xStart, barLen, count) => {
      const barH = 11;
      const barGap = 8;
      const offsetFromCenter = 88;
      for (let i = 0; i < count; i++) {
        const yTop = h / 2 - offsetFromCenter - i * (barH + barGap) - barH;
        ctx.fillRect(xStart, yTop, barLen, barH);
        const yBot = h / 2 + offsetFromCenter + i * (barH + barGap);
        ctx.fillRect(xStart, yBot, barLen, barH);
      }
    };

    const drawAimingPointBig = (xStart, bigLen) => {
      const bigH = 44;
      const offsetFromCenter = 88;
      ctx.fillRect(xStart, h / 2 - offsetFromCenter - bigH, bigLen, bigH);
      ctx.fillRect(xStart, h / 2 + offsetFromCenter, bigLen, bigH);
    };

    // West side (16L -> East): 3 rayas -> Punto de visada grande -> 2 rayas -> 1 raya
    drawStripesPair(404, 58, 3);
    drawAimingPointBig(492, 114);
    drawStripesPair(636, 58, 2);
    drawStripesPair(724, 58, 1);

    // East side (34R -> West mirror): 3 rayas -> Punto de visada grande -> 2 rayas -> 1 raya
    drawStripesPair(w - 228 - 58, 58, 3);
    drawAimingPointBig(w - 318 - 114, 114);
    drawStripesPair(w - 462 - 58, 58, 2);
    drawStripesPair(w - 550 - 58, 58, 1);

    // Eje de pista (Runway Centerline dashed line)
    for (let x = 398; x < w - 228; x += 84) {
      ctx.fillRect(x, h / 2 - 6, 46, 12);
    }
  });
}

export function createApronTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#4a5360';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 4000; i++) {
      const v = 68 + Math.floor(Math.random() * 18);
      ctx.fillStyle = `rgb(${v},${v + 5},${v + 11})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    // Concrete slab grid seams
    ctx.strokeStyle = 'rgba(20, 26, 35, 0.45)';
    ctx.lineWidth = 3;
    const step = 64;
    for (let x = 0; x <= w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }, 16, 10);
}

export function createTerrazzoTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    // Warm modern JORGE PALACIOS stone-beige terrazzo
    ctx.fillStyle = '#e6e1d8';
    ctx.fillRect(0, 0, w, h);

    const colors = ['#d2cabd', '#f2eee7', '#b8ae9e', '#c9c0b1'];
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }

    // Polished tile grid
    ctx.strokeStyle = 'rgba(130, 120, 105, 0.28)';
    ctx.lineWidth = 2;
    const step = 64;
    for (let i = 0; i <= w; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(w, i);
      ctx.stroke();
    }
  }, 14, 16);
}

export function createCarpetTexture(primary = '#1a365d', stripe = '#2b588e') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = primary;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = stripe;
    for (let x = 0; x < w; x += 32) {
      ctx.fillRect(x, 0, 8, h);
    }
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 3, 10);
}

export function createFIDSTexture() {
  return makeCanvasTexture(1024, 420, (ctx, w, h) => {
    ctx.fillStyle = '#071121';
    ctx.fillRect(0, 0, w, h);

    // Peruvian crimson + LAP blue header bar
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, 18, 66);
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(18, 0, w - 18, 66);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px Inter, sans-serif';
    ctx.fillText('✈  SALIDAS / DEPARTURES  •  JORGE PALACIOS LIMA (LIM)', 34, 43);

    // Column titles
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px JetBrains Mono, monospace';
    ctx.fillText('VUELO', 28, 102);
    ctx.fillText('DESTINO', 175, 102);
    ctx.fillText('HORA', 475, 102);
    ctx.fillText('PUERTA', 595, 102);
    ctx.fillText('ESTADO', 735, 102);

    const rows = [
      ['LA-2462', 'MADRID (MAD)', '12:45', 'A1', 'EMBARCANDO', '#10b981'],
      ['H2-5104', 'CUSCO (CUZ)', '12:25', '16L', 'DESPEGANDO', '#f59e0b'],
      ['IB-6650', 'MIAMI (MIA)', '12:30', 'A2', 'ATERRIZANDO', '#38bdf8'],
      ['AV-024', 'BOGOTÁ (BOG)', '13:10', 'A3', 'EN RODAJE', '#a78bfa'],
      ['KL-744', 'ÁMSTERDAM (AMS)', '13:55', 'A2', 'CHECK-IN', '#e2e8f0'],
      ['LA-2015', 'AREQUIPA (AQP)', '14:20', 'A3', 'A TIEMPO', '#94a3b8'],
    ];

    rows.forEach((r, idx) => {
      const y = 148 + idx * 44;
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(30, 58, 102, 0.28)' : 'rgba(15, 29, 54, 0.22)';
      ctx.fillRect(16, y - 28, w - 32, 38);

      ctx.font = 'bold 22px JetBrains Mono, monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(r[0], 28, y);

      ctx.font = 'bold 21px Inter, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(r[1], 175, y);

      ctx.font = '21px JetBrains Mono, monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(r[2], 475, y);

      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 22px JetBrains Mono, monospace';
      ctx.fillText(r[3], 612, y);

      ctx.fillStyle = r[5];
      ctx.font = 'bold 20px Inter, sans-serif';
      ctx.fillText(r[4], 735, y);
    });
  });
}

export function createSignTexture(title, subtitle = '', bg = '#0b1d38', accent = '#38bdf8') {
  return makeCanvasTexture(640, 160, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 16, h);
    ctx.fillRect(0, h - 7, w, 7);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 38px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 34, subtitle ? 72 : 94);

    if (subtitle) {
      ctx.fillStyle = '#bae6fd';
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText(subtitle, 34, 118);
    }
  });
}

export function createProhibitedItemsTexture() {
  return makeCanvasTexture(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    // Warning red header
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, w, 58);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('⚠  CONTROL DE SEGURIDAD • PROHIBIDO', 22, 38);

    const items = [
      ['💧', 'Líquidos > 100 ml', 'Retirar de mochila'],
      ['✂️', 'Objetos cortantes', 'Tijeras, navajas, cúter'],
      ['🔥', 'Inflamables / Gas', 'Encendedores, aerosoles'],
      ['💻', 'Laptops y Baterías', 'Colocar en bandeja aparte'],
    ];

    items.forEach((it, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 18 + col * 244;
      const by = 74 + row * 114;

      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(bx, by, 230, 98);
      ctx.strokeStyle = idx < 3 ? '#ef4444' : '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, 230, 98);

      // Prohibited circle icon
      ctx.fillStyle = idx < 3 ? 'rgba(239,68,68,0.22)' : 'rgba(56,189,248,0.22)';
      ctx.beginPath();
      ctx.arc(bx + 34, by + 49, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '24px Inter, sans-serif';
      ctx.fillText(it[0], bx + 20, by + 58);

      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(it[1], bx + 66, by + 42);
      ctx.font = '13px Inter, sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(it[2], bx + 66, by + 68);
    });
  });
}

export function createXrayScreenTexture() {
  return makeCanvasTexture(256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#03111c';
    ctx.fillRect(0, 0, w, h);

    // X-ray false color scan of a suitcase with laptop (blue/metallic) & liquids (orange/organic)
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 26, 184, 108);

    // Organic clothes (orange tint)
    ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
    ctx.fillRect(46, 36, 78, 88);
    // Laptop (dense blue/cyan)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.fillRect(132, 42, 74, 52);
    // Highlighted suspicious bottle/metal outline (red alert box)
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.strokeRect(142, 98, 42, 26);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.45)';
    ctx.fillRect(146, 102, 34, 18);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('SCAN RAYOS-X  OK / REV', 12, 18);
  });
}

export function createPeruMuralTexture() {
  return makeCanvasTexture(1024, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#7f1d1d');
    grad.addColorStop(0.35, '#991b1b');
    grad.addColorStop(0.7, '#0c4a6e');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Stylized geometric Andean/Nazca gold accent bands
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
    ctx.lineWidth = 3;
    for (let x = 20; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 18);
      ctx.lineTo(x + 28, 36);
      ctx.lineTo(x + 56, 18);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, h - 18);
      ctx.lineTo(x + 28, h - 36);
      ctx.lineTo(x + 56, h - 18);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px Inter, sans-serif';
    ctx.fillText('BIENVENIDOS A LIMA • PERÚ', 64, 126);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 26px Inter, sans-serif';
    ctx.fillText('AEROPUERTO INTERNACIONAL JORGE PALACIOS  •  HUB DE SUDAMÉRICA', 66, 174);
  });
}

export function createCockpitAvionicsTexture() {
  return makeCanvasTexture(1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#0e131b';
    ctx.fillRect(0, 0, w, h);

    const drawPFD = (x, y, sw, sh) => {
      ctx.fillStyle = '#060c14';
      ctx.fillRect(x, y, sw, sh);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(x + 28, y + 18, sw - 56, sh * 0.42);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x + 28, y + 18 + sh * 0.42, sw - 56, sh * 0.36);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 28, y + 18 + sh * 0.42);
      ctx.lineTo(x + sw - 28, y + 18 + sh * 0.42);
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x + 4, y + 14, 20, sh - 28);
      ctx.fillRect(x + sw - 24, y + 14, 20, sh - 28);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, sw, sh);
    };

    const drawND = (x, y, sw, sh) => {
      ctx.fillStyle = '#040a12';
      ctx.fillRect(x, y, sw, sh);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x + sw / 2, y + sh * 0.85, sh * 0.65, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + sw / 2, y + sh * 0.85, sh * 0.38, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.strokeStyle = '#e879f9';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x + sw / 2, y + sh * 0.85);
      ctx.lineTo(x + sw * 0.56, y + sh * 0.48);
      ctx.lineTo(x + sw * 0.44, y + sh * 0.18);
      ctx.stroke();
      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(x, y, sw, sh);
    };

    drawPFD(24, 24, 190, 195);
    drawND(232, 24, 190, 195);

    ctx.fillStyle = '#060c14';
    ctx.fillRect(442, 24, 140, 195);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(442, 24, 140, 195);
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 16px JetBrains Mono, monospace';
    ctx.fillText('SPJC / LIM', 454, 58);
    ctx.fillText('N1  24.8%', 454, 90);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('FUEL 14.2T', 454, 130);
    ctx.fillStyle = '#facc15';
    ctx.fillText('RWY 16L OK', 454, 170);

    drawND(602, 24, 190, 195);
    drawPFD(810, 24, 190, 195);
  });
}

export function createIFEMapTexture() {
  return makeCanvasTexture(256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#07162a';
    ctx.fillRect(0, 0, w, h);

    // Subtle map grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Flight arc LIM -> MAD
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(38, 122);
    ctx.quadraticCurveTo(126, 36, 218, 46);
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(38, 122, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(218, 46, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px JetBrains Mono, monospace';
    ctx.fillText('LIM', 22, 144);
    ctx.fillText('MAD', 202, 34);
    ctx.fillStyle = '#bae6fd';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillText('LA-2462 • LIMA → MADRID', 14, 18);
  });
}

export function createExchangeBoardTexture() {
  return makeCanvasTexture(384, 220, (ctx, w, h) => {
    ctx.fillStyle = '#052e16';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(0, 0, w, 48);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText('💱 CASA DE CAMBIO • LIM', 18, 32);

    ctx.font = 'bold 18px JetBrains Mono, monospace';
    const rates = [
      ['USD $', 'C: 3.71', 'V: 3.78'],
      ['EUR €', 'C: 3.98', 'V: 4.12'],
      ['CLP $', 'C: 0.0038', 'V: 0.0042'],
    ];
    rates.forEach((r, i) => {
      const y = 92 + i * 44;
      ctx.fillStyle = '#fde047';
      ctx.fillText(r[0], 20, y);
      ctx.fillStyle = '#86efac';
      ctx.fillText(r[1], 125, y);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(r[2], 250, y);
    });
  });
}

export function createZoneBannerTexture(numberLabel, title, subtitle, bgHex, borderHex) {
  return makeCanvasTexture(768, 180, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    // Number pill
    ctx.fillStyle = borderHex;
    ctx.fillRect(24, 34, 88, 112);
    ctx.fillStyle = '#06101e';
    ctx.font = 'bold 64px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(numberLabel, 68, 112);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 52px Inter, sans-serif';
    ctx.fillText(title, 136, 92);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 26px Inter, sans-serif';
    ctx.fillText(subtitle, 138, 140);
  });
}

export function createLicensePlateTexture(code, style = 'peru') {
  return makeCanvasTexture(256, 96, (ctx, w, h) => {
    const bg = style === 'taxi' ? '#fef08a' : style === 'gse' ? '#facc15' : style === 'fire' ? '#dc2626' : '#f8fafc';
    const headerBg = style === 'taxi' ? '#eab308' : style === 'gse' ? '#0f172a' : style === 'fire' ? '#7f1d1d' : '#1e3a8a';
    const textCol = style === 'fire' ? '#ffffff' : '#0f172a';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    // Top stripe
    ctx.fillStyle = headerBg;
    ctx.fillRect(6, 6, w - 12, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Inter, sans-serif';
    ctx.textAlign = 'center';
    const headerTxt = style === 'gse' ? 'LIM • AEROPUERTO GSE' : style === 'fire' ? 'SEI • BOMBEROS LIM' : 'PERÚ • LIMA';
    ctx.fillText(headerTxt, w / 2, 22);

    ctx.fillStyle = textCol;
    ctx.font = 'bold 44px JetBrains Mono, monospace';
    ctx.fillText(code, w / 2, 74);
  });
}

export function createFuelTankLabelTexture(unitCode = 'FUEL-01') {
  return makeCanvasTexture(512, 180, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Aviation Jet-A1 Red safety stripe top & bottom
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillRect(0, h - 24, w, 24);

    // UN 1863 Flammable Liquid Class 3 Hazard Diamond on left
    ctx.save();
    ctx.translate(74, h / 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-36, -36, 72, 72);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(-32, -32, 64, 64);
    ctx.restore();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1863', 74, h / 2 + 5);
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText('3', 74, h / 2 + 30);

    // Main Fuel Label text
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 40px Inter, sans-serif';
    ctx.fillText('COMBUSTIBLE JET A-1', 132, 76);

    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText(`PELIGRO INFLAMABLE • ${unitCode}`, 134, 114);

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 17px JetBrains Mono, monospace';
    ctx.fillText('NO FUMAR  •  AVIATION FUEL LIM', 134, 144);
  });
}

export function createSpaceTagTexture(label, sub = '', accentHex = '#38bdf8', bgHex = '#071426') {
  return makeCanvasTexture(512, 112, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    ctx.fillStyle = accentHex;
    ctx.fillRect(3, 3, 14, h - 6);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, 28, sub ? 52 : 66);

    if (sub) {
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 19px Inter, sans-serif';
      ctx.fillText(sub, 28, 86);
    }
  });
}

export function createCustomsChannelTexture(isGreen = true) {
  return makeCanvasTexture(512, 160, (ctx, w, h) => {
    ctx.fillStyle = isGreen ? '#052e16' : '#450a0a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = isGreen ? '#22c55e' : '#ef4444';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Circle icon
    ctx.fillStyle = isGreen ? '#22c55e' : '#ef4444';
    ctx.beginPath();
    ctx.arc(62, h / 2, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 38px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isGreen ? '✓' : '!', 62, h / 2 + 13);

    ctx.textAlign = 'left';
    ctx.font = 'bold 34px Inter, sans-serif';
    ctx.fillText(isGreen ? 'CANAL VERDE' : 'CANAL ROJO', 114, 68);
    ctx.fillStyle = isGreen ? '#bbf7d0' : '#fecaca';
    ctx.font = '600 21px Inter, sans-serif';
    ctx.fillText(
      isGreen ? 'NADA QUE DECLARAR • SALIDA LIBRE' : 'BIENES POR DECLARAR • INSPECCIÓN',
      114,
      112
    );
  });
}

export function createAircraftRegTexture(regCode = 'OB-2462-P', sub = 'PERÚ • LIM', accentHex = '#dc2626') {
  return makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    // Peruvian / airline nationality band on left
    ctx.fillStyle = accentHex;
    ctx.fillRect(10, 10, 26, h - 20);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(36, 10, 24, h - 20);
    ctx.fillStyle = accentHex;
    ctx.fillRect(60, 10, 26, h - 20);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 58px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(regCode, 104, 72);

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText(sub, 106, 106);
  });
}

// Zona de Parada / Stopway (ICAO Yellow Chevrons >>> pointing toward runway!)
export function createStopwayChevronTexture(pointRight = true) {
  return makeCanvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#252c37';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 22;
    ctx.lineCap = 'square';

    // 3 bold ICAO yellow chevrons pointing toward the runway threshold
    const xs = [44, 128, 212];
    xs.forEach((cx) => {
      const tipX = pointRight ? cx + 34 : cx - 34;
      const tailX = pointRight ? cx - 68 : cx + 68;
      ctx.beginPath();
      ctx.moveTo(tailX, 24);
      ctx.lineTo(tipX, h / 2);
      ctx.lineTo(tailX, h - 24);
      ctx.stroke();
    });
  });
}

// Punto de Espera (ICAO Pattern A Runway Holding Position: 2 solid + 2 dashed yellow stripes!)
export function createHoldShortMarkingTexture() {
  return makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#262d38';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#facc15';
    // North side (Runway side): 2 dashed yellow lines
    for (let x = 12; x < w - 12; x += 56) {
      ctx.fillRect(x, 14, 34, 14);
      ctx.fillRect(x, 38, 34, 14);
    }
    // South side (Taxiway holding side): 2 continuous solid yellow lines
    ctx.fillRect(8, 72, w - 16, 14);
    ctx.fillRect(8, 96, w - 16, 14);
  });
}

// Mandatory Runway Hold-Short Sign (Red background, white bold text: 16L - 34R)
export function createRunwayHoldSignTexture(text = '16L - 34R') {
  return makeCanvasTexture(384, 128, (ctx, w, h) => {
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 4);
  });
}

// ICAO Taxiway Location / Direction Sign (Black-on-Yellow or Yellow-on-Black)
export function createTaxiwaySignTexture(code = 'A', isLocation = true) {
  return makeCanvasTexture(192, 128, (ctx, w, h) => {
    ctx.fillStyle = isLocation ? '#0f172a' : '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = isLocation ? '#facc15' : '#0f172a';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = isLocation ? '#facc15' : '#0f172a';
    ctx.font = 'bold 72px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, w / 2, h / 2 + 4);
  });
}

// Real ICAO Red-and-White Checkered Navigation Aid Equipment Shelter (ILS / VOR)
export function createCheckeredShelterTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const cell = 64;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const isRed = ((x / cell) + (y / cell)) % 2 === 0;
        ctx.fillStyle = isRed ? '#dc2626' : '#f8fafc';
        ctx.fillRect(x, y, cell, cell);
      }
    }
  });
}

export function createGrassTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    // Lima Callao coastal airfield terrain (subtle coastal sage-green & sandy arid tones)
    ctx.fillStyle = '#4a5a44';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 6500; i++) {
      const g = 82 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgb(${Math.floor(g * 0.84)}, ${g}, ${Math.floor(g * 0.72)})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.025)';
    for (let y = 0; y < h; y += 64) {
      ctx.fillRect(0, y, w, 32);
    }
  }, 18, 18);
}
