// hero.js - 專屬 Q 版勇者角色模組（支援 4 方向：左/右/上/下 與手動解鎖裝備 Lv.1~Lv.4）
(function (global) {
  let FORCE_TIER = null; // 平日維持 null，交由遊戲內手動裝備控制

  function normalizeDirection(facing) {
    if (facing === -1 || facing === "left" || facing === "L" || facing === "west") return "left";
    if (facing === "up" || facing === "back" || facing === "U" || facing === "north") return "up";
    if (facing === "down" || facing === "front" || facing === "D" || facing === "south") return "down";
    return "right";
  }

  function drawStar4(c, x, y, rOuter, rInner) {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? rOuter : rInner;
      const px = x + Math.cos(ang) * r;
      const py = y + Math.sin(ang) * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }

  function drawLegAndBoot(c, angle, isFront) {
    c.save();
    c.rotate(angle);

    c.fillStyle = "#6d614a";
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2;
    c.beginPath();
    c.rect(-5.5, 0, 11, 14);
    c.fill();
    c.stroke();

    const bootGrad = c.createLinearGradient(0, 8, 0, 22);
    bootGrad.addColorStop(0, "#b4c887");
    bootGrad.addColorStop(1, "#839957");
    c.fillStyle = bootGrad;
    c.beginPath();
    c.rect(-6.5, 8, 13, 12);
    c.fill();
    c.stroke();

    c.fillStyle = "#b4c887";
    c.beginPath();
    c.moveTo(-8, 7);
    c.lineTo(8, 7);
    c.lineTo(7, 13);
    c.lineTo(-7, 13);
    c.closePath();
    c.fill();
    c.lineWidth = 1.8;
    c.stroke();

    c.strokeStyle = "#78583a";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, 10);
    c.lineTo(-2, 16);
    c.moveTo(1, 10);
    c.lineTo(3, 16);
    c.stroke();

    c.fillStyle = isFront ? "#b4c887" : "#a8bd7a";
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-7, 19);
    c.lineTo(10, 19);
    c.quadraticCurveTo(15, 19, 15, 25);
    c.quadraticCurveTo(15, 28, 9, 28);
    c.lineTo(-7, 28);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#6d503a";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-7, 25);
    c.lineTo(15, 25);
    c.lineTo(14, 28);
    c.lineTo(-7, 28);
    c.closePath();
    c.fill();
    c.stroke();

    c.restore();
  }

  // 正面(down) 與 背面(up) 專用雙腳與戰靴
  function drawFrontBackLeg(c, phase, isBackView) {
    c.save();
    const lift = Math.max(0, phase);
    const planted = Math.max(0, -phase);

    if (isBackView) {
      c.translate(0, -lift * 5.5 + planted * 0.8);
      const sc = 1 - lift * 0.06;
      c.scale(sc, 1 - lift * 0.05);
    } else {
      c.translate(0, -lift * 5 + planted * 1.2);
      const sc = 1 + lift * 0.06 - planted * 0.04;
      c.scale(sc, 1 - lift * 0.04);
    }

    // 褲管
    c.fillStyle = "#6d614a";
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2;
    c.beginPath();
    c.rect(-5, 0, 10, 14);
    c.fill();
    c.stroke();

    // 靴筒
    const bootGrad = c.createLinearGradient(0, 8, 0, 22);
    bootGrad.addColorStop(0, "#b4c887");
    bootGrad.addColorStop(1, "#839957");
    c.fillStyle = bootGrad;
    c.beginPath();
    c.rect(-6, 8, 12, 12);
    c.fill();
    c.stroke();

    // 靴口翻邊
    c.fillStyle = "#b4c887";
    c.beginPath();
    c.moveTo(-7.2, 7);
    c.lineTo(7.2, 7);
    c.lineTo(6.4, 13);
    c.lineTo(-6.4, 13);
    c.closePath();
    c.fill();
    c.lineWidth = 1.8;
    c.stroke();

    if (isBackView) {
      // 背面靴跟縫線
      c.strokeStyle = "#60733b";
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(0, 13);
      c.lineTo(0, 22);
      c.stroke();

      // 靴底（背面抬腳時會看到更多鞋底）
      c.fillStyle = "#a8bd7a";
      c.strokeStyle = "#1e293b";
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(-6.5, 19, 13, 8.5, 3.5);
      c.fill();
      c.stroke();

      c.fillStyle = "#6d503a";
      c.lineWidth = 1.6;
      const soleTop = 24 - lift * 2.5;
      c.beginPath();
      c.roundRect(-6.5, soleTop, 13, 28 - soleTop, 2);
      c.fill();
      c.stroke();
    } else {
      // 正面鞋帶
      c.strokeStyle = "#78583a";
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-2.5, 14);
      c.lineTo(2.5, 17);
      c.moveTo(2.5, 14);
      c.lineTo(-2.5, 17);
      c.stroke();

      // 正面靴頭
      c.fillStyle = "#b4c887";
      c.strokeStyle = "#1e293b";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-6.5, 19);
      c.lineTo(6.5, 19);
      c.quadraticCurveTo(7.8, 25, 6.2, 27.5);
      c.quadraticCurveTo(0, 28.5, -6.2, 27.5);
      c.quadraticCurveTo(-7.8, 25, -6.5, 19);
      c.closePath();
      c.fill();
      c.stroke();

      // 正面鞋底
      c.fillStyle = "#6d503a";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-6.8, 24.5);
      c.quadraticCurveTo(0, 26, 6.8, 24.5);
      c.lineTo(6.2, 27.5);
      c.quadraticCurveTo(0, 28.5, -6.2, 27.5);
      c.closePath();
      c.fill();
      c.stroke();
    }

    c.restore();
  }

  // 純劍身繪製核心（方便同時用於角色手持與武器庫縮圖預覽）
  function drawWeaponCore(c, tier, t) {
    const OL = "#1e293b";

    if (tier === 1) {
      // 【Lv.1 蒼藍騎士劍】
      c.fillStyle = "#9e3c3c";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.roundRect(-3, -4, 6, 20, 2);
      c.fill();
      c.stroke();

      c.fillStyle = "#cbd5e1";
      c.beginPath();
      c.moveTo(-4, 15);
      c.lineTo(4, 15);
      c.lineTo(5.5, 21);
      c.quadraticCurveTo(0, 23, -5.5, 21);
      c.closePath();
      c.fill();
      c.stroke();

      c.save();
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 7;
      const g1 = c.createLinearGradient(-6, -76, 6, -6);
      g1.addColorStop(0, "#ffffff");
      g1.addColorStop(0.55, "#bae6fd");
      g1.addColorStop(1, "#0284c7");
      c.fillStyle = g1;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-6, -6);
      c.lineTo(-4.5, -64);
      c.lineTo(0, -76);
      c.lineTo(4.5, -64);
      c.lineTo(6, -6);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      c.strokeStyle = "#ffffff";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(0, -10);
      c.lineTo(0, -68);
      c.stroke();

      c.fillStyle = "#e2e8f0";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-13, -6);
      c.quadraticCurveTo(0, -11, 13, -6);
      c.lineTo(10, -1);
      c.quadraticCurveTo(0, -4, -10, -1);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(0, -5, 2.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else if (tier === 2) {
      // 【Lv.2 紅蓮炎獄巨劍】
      c.fillStyle = "#450a0a";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.roundRect(-3.2, -4, 6.4, 20, 2);
      c.fill();
      c.stroke();

      c.fillStyle = "#fbbf24";
      c.beginPath();
      c.moveTo(0, 22);
      c.lineTo(-5, 14);
      c.lineTo(5, 14);
      c.closePath();
      c.fill();
      c.stroke();

      c.save();
      c.shadowColor = "#f97316";
      c.shadowBlur = 10;
      const g2 = c.createLinearGradient(0, -7, 0, -86);
      g2.addColorStop(0, "#7f1d1d");
      g2.addColorStop(0.45, "#ea580c");
      g2.addColorStop(0.85, "#facc15");
      g2.addColorStop(1, "#ffffff");
      c.fillStyle = g2;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-8, -7);
      c.lineTo(-11, -26);
      c.lineTo(-7, -30);
      c.lineTo(-10, -50);
      c.lineTo(-6, -54);
      c.lineTo(-8, -72);
      c.lineTo(0, -86);
      c.lineTo(8, -72);
      c.lineTo(6, -54);
      c.lineTo(10, -50);
      c.lineTo(7, -30);
      c.lineTo(11, -26);
      c.lineTo(8, -7);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      c.fillStyle = "#fef08a";
      c.beginPath();
      c.moveTo(-3, -14);
      c.lineTo(-4, -52);
      c.lineTo(0, -76);
      c.lineTo(4, -52);
      c.lineTo(3, -14);
      c.closePath();
      c.fill();

      c.fillStyle = "#fbbf24";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-18, -2);
      c.quadraticCurveTo(-9, -14, 0, -8);
      c.quadraticCurveTo(9, -14, 18, -2);
      c.lineTo(12, -11);
      c.quadraticCurveTo(0, -15, -12, -11);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = "#ef4444";
      c.strokeStyle = "#fef08a";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(0, -12);
      c.lineTo(4.5, -6);
      c.lineTo(0, 0);
      c.lineTo(-4.5, -6);
      c.closePath();
      c.fill();
      c.stroke();

      const p1 = Math.sin(t * 6) * 2.5;
      c.fillStyle = "#fde047";
      c.beginPath();
      c.arc(-13, -42 + p1, 2.2, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fb923c";
      c.beginPath();
      c.arc(14, -60 - p1, 2, 0, Math.PI * 2);
      c.fill();
    } else if (tier === 3) {
      // 【Lv.3 創世星界神劍】
      c.fillStyle = "#312e81";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.roundRect(-3.2, -4, 6.4, 20, 2);
      c.fill();
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.strokeStyle = "#fbbf24";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(0, 22);
      c.lineTo(-5, 15);
      c.lineTo(0, 11);
      c.lineTo(5, 15);
      c.closePath();
      c.fill();
      c.stroke();

      c.save();
      c.shadowColor = "#e879f9";
      c.shadowBlur = 12;
      const g3f = c.createLinearGradient(-12, -92, 12, -10);
      g3f.addColorStop(0, "#fef9c3");
      g3f.addColorStop(0.5, "#f59e0b");
      g3f.addColorStop(1, "#b45309");
      c.fillStyle = g3f;
      c.strokeStyle = OL;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-10, -10);
      c.lineTo(-13, -32);
      c.lineTo(-9, -36);
      c.lineTo(-10, -70);
      c.lineTo(0, -92);
      c.lineTo(10, -70);
      c.lineTo(9, -36);
      c.lineTo(13, -32);
      c.lineTo(10, -10);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      const g3c = c.createLinearGradient(0, -13, 0, -84);
      g3c.addColorStop(0, "#312e81");
      g3c.addColorStop(0.35, "#c026d3");
      g3c.addColorStop(0.7, "#38bdf8");
      g3c.addColorStop(1, "#ffffff");
      c.fillStyle = g3c;
      c.beginPath();
      c.moveTo(-5, -13);
      c.lineTo(-7, -32);
      c.lineTo(-4, -36);
      c.lineTo(-5, -68);
      c.lineTo(0, -84);
      c.lineTo(5, -68);
      c.lineTo(4, -36);
      c.lineTo(7, -32);
      c.lineTo(5, -13);
      c.closePath();
      c.fill();

      c.strokeStyle = "#ffffff";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(0, -16);
      c.lineTo(0, -76);
      c.stroke();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(0, -34, 3, 0, Math.PI * 2);
      c.arc(0, -54, 2.2, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = "#fde047";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 2, -6);
        c.quadraticCurveTo(s * 14, -21, s * 26, -14);
        c.quadraticCurveTo(s * 19, -6, s * 23, -1);
        c.quadraticCurveTo(s * 13, -4, s * 3, -2);
        c.closePath();
        c.fill();
        c.stroke();
      }
      c.fillStyle = "#fbbf24";
      c.beginPath();
      c.arc(0, -7, 6.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#ffffff";
      c.strokeStyle = "#38bdf8";
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(0, -12);
      c.lineTo(4.5, -7);
      c.lineTo(0, -2);
      c.lineTo(-4.5, -7);
      c.closePath();
      c.fill();
      c.stroke();

      const p3 = Math.sin(t * 5) * 2.5;
      c.fillStyle = "#e879f9";
      drawStar4(c, -16, -40 + p3, 5.5, 2);
      c.fillStyle = "#38bdf8";
      drawStar4(c, 16, -58 - p3, 5.5, 2);
    } else {
      // 【Lv.4 終焉極光・神龍天翔劍】
      c.save();
      c.translate(0, -9);
      c.rotate(t * 2.2);
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.8;
      c.setLineDash([5, 3]);
      c.beginPath();
      c.arc(0, 0, 15, 0, Math.PI * 2);
      c.stroke();
      c.restore();

      c.fillStyle = "#881337";
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.roundRect(-3.4, -4, 6.8, 20, 2);
      c.fill();
      c.stroke();

      c.fillStyle = "#e879f9";
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(0, 23);
      c.lineTo(-6, 15);
      c.lineTo(0, 10);
      c.lineTo(6, 15);
      c.closePath();
      c.fill();
      c.stroke();

      c.save();
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 14;
      const g4a = c.createLinearGradient(0, -12, 0, -100);
      g4a.addColorStop(0, "#f43f5e");
      g4a.addColorStop(0.28, "#f59e0b");
      g4a.addColorStop(0.55, "#10b981");
      g4a.addColorStop(0.8, "#38bdf8");
      g4a.addColorStop(1, "#ffffff");

      c.fillStyle = g4a;
      c.beginPath();
      c.moveTo(-3.5, -12);
      c.lineTo(-2.5, -92);
      c.lineTo(0, -100);
      c.lineTo(2.5, -92);
      c.lineTo(3.5, -12);
      c.closePath();
      c.fill();

      const g4f = c.createLinearGradient(-12, -41, 12, -12);
      g4f.addColorStop(0, "#fef9c3");
      g4f.addColorStop(0.5, "#f59e0b");
      g4f.addColorStop(1, "#b45309");
      c.fillStyle = g4f;
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 11, -12);
        c.lineTo(s * 14, -36);
        c.lineTo(s * 7, -41);
        c.lineTo(s * 5, -12);
        c.closePath();
        c.fill();
        c.stroke();
      }

      c.fillStyle = g4a;
      c.strokeStyle = "#ffffff";
      c.lineWidth = 1.4;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 13, -45);
        c.lineTo(s * 11, -72);
        c.lineTo(s * 5, -76);
        c.lineTo(s * 6, -45);
        c.closePath();
        c.fill();
        c.stroke();
      }

      c.fillStyle = "#ffffff";
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-7, -79);
      c.lineTo(0, -102);
      c.lineTo(7, -79);
      c.lineTo(0, -75);
      c.closePath();
      c.fill();
      c.stroke();

      c.strokeStyle = "#ffffff";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, -15);
      c.lineTo(0, -94);
      c.stroke();
      c.restore();

      c.fillStyle = "#f43f5e";
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.8;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 2, -6);
        c.quadraticCurveTo(s * 16, -24, s * 29, -17);
        c.quadraticCurveTo(s * 22, -8, s * 27, 0);
        c.quadraticCurveTo(s * 15, -4, s * 3, -2);
        c.closePath();
        c.fill();
        c.stroke();
      }
      c.fillStyle = "#fde047";
      c.strokeStyle = OL;
      c.beginPath();
      c.arc(0, -8, 7, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#ffffff";
      c.strokeStyle = "#e879f9";
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(0, -14);
      c.lineTo(5, -8);
      c.lineTo(0, -2);
      c.lineTo(-5, -8);
      c.closePath();
      c.fill();
      c.stroke();

      const p4 = Math.sin(t * 6) * 2.5;
      c.fillStyle = "#fde047";
      drawStar4(c, -18, -50 + p4, 6, 2);
      c.fillStyle = "#38bdf8";
      drawStar4(c, 18, -66 - p4, 6, 2);
    }
  }

  function drawWeapon(c, tier, t) {
    c.save();
    c.translate(26, 10);
    c.rotate((56 * Math.PI) / 180);
    drawWeaponCore(c, tier, t);
    c.restore();
  }

  // 給武器庫卡片繪製單把劍縮圖使用
  function drawSwordPreview(c, tier, width, height, t) {
    c.save();
    c.clearRect(0, 0, width, height);
    c.translate(width / 2, height / 2);
    c.rotate((38 * Math.PI) / 180);
    const scale = Math.min(width, height) / 145;
    c.scale(scale, scale);
    c.translate(0, 38);
    c.lineJoin = "round";
    c.lineCap = "round";
    drawWeaponCore(c, tier, t || 0);
    c.restore();
  }

  function drawSlashArcShape(c, tier, alpha, scale, offsetX, offsetY, rotAngle) {
    c.save();
    c.translate(offsetX, offsetY);
    if (rotAngle) c.rotate(rotAngle);
    c.scale(scale, scale);
    c.globalAlpha = Math.max(0, Math.min(1, alpha));

    if (tier === 1) {
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 10;
      const g = c.createLinearGradient(0, -90, 95, 50);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.5, "#38bdf8");
      g.addColorStop(1, "rgba(37, 99, 235, 0)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(-5, -88);
      c.quadraticCurveTo(125, -60, 88, 52);
      c.quadraticCurveTo(96, -32, -5, -88);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.85)";
      c.beginPath();
      c.moveTo(15, -72);
      c.quadraticCurveTo(108, -44, 82, 38);
      c.quadraticCurveTo(90, -32, 15, -72);
      c.fill();
    } else if (tier === 2) {
      c.shadowColor = "#f97316";
      c.shadowBlur = 12;
      const g = c.createLinearGradient(0, -95, 105, 58);
      g.addColorStop(0, "#fef08a");
      g.addColorStop(0.45, "#f97316");
      g.addColorStop(1, "rgba(220, 38, 38, 0)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(-18, -96);
      c.quadraticCurveTo(138, -70, 96, 60);
      c.quadraticCurveTo(104, -32, -18, -96);
      c.fill();
      c.fillStyle = "#fef08a";
      c.beginPath();
      c.moveTo(6, -78);
      c.quadraticCurveTo(118, -50, 88, 46);
      c.quadraticCurveTo(96, -32, 6, -78);
      c.fill();
      c.fillStyle = "#fde047";
      c.beginPath();
      c.arc(105, -25, 4.5, 0, Math.PI * 2);
      c.arc(114, 15, 3.8, 0, Math.PI * 2);
      c.fill();
    } else if (tier === 3) {
      c.shadowColor = "#e879f9";
      c.shadowBlur = 14;
      const g = c.createLinearGradient(-15, -108, 115, 65);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.32, "#e879f9");
      g.addColorStop(0.68, "#38bdf8");
      g.addColorStop(1, "rgba(79, 70, 229, 0)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(-28, -108);
      c.quadraticCurveTo(152, -78, 102, 68);
      c.quadraticCurveTo(112, -38, -28, -108);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.9)";
      c.beginPath();
      c.moveTo(-2, -88);
      c.quadraticCurveTo(128, -56, 94, 52);
      c.quadraticCurveTo(102, -36, -2, -88);
      c.fill();
      c.fillStyle = "#ffffff";
      drawStar4(c, 110, -32, 12, 4);
      c.fillStyle = "#e879f9";
      drawStar4(c, 122, 16, 9, 3);
    } else {
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 16;
      const g = c.createLinearGradient(-35, -115, 130, 75);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.25, "#fde047");
      g.addColorStop(0.55, "#38bdf8");
      g.addColorStop(0.8, "#e879f9");
      g.addColorStop(1, "rgba(244, 63, 94, 0)");
      c.fillStyle = g;

      c.beginPath();
      c.moveTo(-38, -115);
      c.quadraticCurveTo(164, -84, 108, 76);
      c.quadraticCurveTo(118, -42, -38, -115);
      c.fill();

      c.beginPath();
      c.moveTo(-8, 62);
      c.quadraticCurveTo(112, 32, 148, -88);
      c.quadraticCurveTo(96, 10, -8, 62);
      c.fill();

      c.fillStyle = "rgba(255,255,255,0.92)";
      c.beginPath();
      c.moveTo(-8, -94);
      c.quadraticCurveTo(138, -60, 98, 58);
      c.quadraticCurveTo(108, -38, -8, -94);
      c.fill();
      c.beginPath();
      c.moveTo(12, 46);
      c.quadraticCurveTo(106, 20, 136, -72);
      c.quadraticCurveTo(90, 6, 12, 46);
      c.fill();

      c.fillStyle = "#ffffff";
      drawStar4(c, 118, -42, 15, 4.5);
      c.fillStyle = "#fde047";
      drawStar4(c, 136, 12, 12, 3.5);
      c.fillStyle = "#e879f9";
      drawStar4(c, 88, 46, 9, 2.8);
    }

    c.restore();
  }

  function drawSlashVFX(c, tier, p, dir) {
    if (p < 0.22 || p > 0.88) return;
    const localP = (p - 0.22) / 0.66;
    const alpha = localP < 0.25 ? localP / 0.25 : 1 - (localP - 0.25) / 0.75;
    const scale = 0.85 + localP * 0.35;

    if (dir === "down") {
      drawSlashArcShape(c, tier, alpha, scale * 0.82, 0, -28, Math.PI / 2);
    } else if (dir === "up") {
      drawSlashArcShape(c, tier, alpha, scale * 0.78, 0, -68, -Math.PI / 2);
    } else {
      drawSlashArcShape(c, tier, alpha, scale, 0, -50, 0);
    }
  }

  function drawHurtOverlay(c, hurtTimer) {
    const flashAlpha = Math.sin((1 - hurtTimer) * Math.PI * 6) > 0 ? 0.42 : 0;
    if (flashAlpha > 0) {
      c.fillStyle = `rgba(239, 68, 68, ${flashAlpha})`;
      c.beginPath();
      c.arc(0, -55, 42, 0, Math.PI * 2);
      c.fill();
    }
    if (hurtTimer > 0.35) {
      const spScale = 0.7 + (1 - hurtTimer) * 0.9;
      c.save();
      c.translate(10, -45);
      c.scale(spScale, spScale);
      c.fillStyle = "#ef4444";
      c.strokeStyle = "#fde047";
      c.lineWidth = 2;
      drawStar4(c, 0, 0, 22, 7);
      c.stroke();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(0, 0, 6, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  function drawTier4Aura(c, t) {
    c.save();
    const auraPulse = 0.95 + Math.sin(t * 5) * 0.07;
    c.scale(auraPulse, auraPulse);
    c.globalAlpha = 0.62 + Math.sin(t * 5) * 0.15;
    const ag = c.createLinearGradient(0, 0, 0, -135);
    ag.addColorStop(0, "rgba(253, 224, 71, 0.78)");
    ag.addColorStop(0.5, "rgba(56, 189, 248, 0.45)");
    ag.addColorStop(1, "rgba(232, 121, 249, 0)");
    c.fillStyle = ag;
    c.beginPath();
    c.moveTo(-42, 2);
    c.quadraticCurveTo(-52, -55, -28, -115);
    c.quadraticCurveTo(-12, -90, 0, -138);
    c.quadraticCurveTo(16, -92, 32, -118);
    c.quadraticCurveTo(52, -55, 42, 2);
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawTier4SpiritsFrontBack(c, t, spiritY, spiritScale) {
    const hoverY = Math.sin(t * 4) * 5;
    c.save();
    c.translate(0, spiritY + hoverY);
    c.shadowColor = "#38bdf8";
    c.shadowBlur = 8;

    const sg = c.createLinearGradient(0, -28, 0, 12);
    sg.addColorStop(0, "#ffffff");
    sg.addColorStop(0.5, "#38bdf8");
    sg.addColorStop(1, "#e879f9");

    for (const [bx, by, br] of [[-38, -86, -0.35], [38, -86, 0.35]]) {
      c.save();
      c.translate(bx, by);
      c.rotate(br);
      c.scale(spiritScale, spiritScale);
      c.fillStyle = sg;
      c.strokeStyle = "#ffffff";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(0, -28);
      c.lineTo(4, -6);
      c.lineTo(0, 12);
      c.lineTo(-4, -6);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#fde047";
      c.beginPath();
      c.moveTo(-8, -4);
      c.lineTo(8, -4);
      c.lineTo(0, 2);
      c.closePath();
      c.fill();
      c.restore();
    }
    c.restore();
  }

  // ==================== 左／右 橫向繪製（原版） ====================
  function drawHeroHorizontal(c, tier, t, hurtTimer, slashTimer, isWalking) {
    const OL = "#1e293b";

    let bodyX = 0;
    let bodyY = 0;
    let bodyRot = 0;
    let scaleX = 1;
    let scaleY = 1;
    let headRot = 0;
    let legFrontRot = 0;
    let legBackRot = 0;
    let swordArmRot = 0;
    let leftArmRot = 0;
    let pouchRot = 0;
    let spiritX = 0;
    let spiritY = 0;
    let spiritRot = 0;
    let crestAlpha = tier === 4 ? 0.9 : 0;
    let attackProg = 0;
    const isHurt = hurtTimer > 0;

    if (isHurt) {
      const hp = Math.max(0, Math.min(1, 1 - hurtTimer));
      const bump = Math.sin(hp * Math.PI);
      bodyX = -bump * 18;
      bodyY = -Math.sin(hp * Math.PI * 1.3) * 8;
      bodyRot = -bump * 0.26;
      headRot = -bump * 0.24;
      swordArmRot = bump * 0.48;
      leftArmRot = -bump * 0.65;
      legFrontRot = -bump * 0.3;
      legBackRot = bump * 0.25;
      pouchRot = bump * 0.3;
    } else if (slashTimer > 0) {
      attackProg = Math.max(0, Math.min(1, 1 - slashTimer));
      if (attackProg < 0.24) {
        const k = attackProg / 0.24;
        bodyX = -10 * k;
        bodyY = 5 * k;
        bodyRot = -0.16 * k;
        scaleY = 1 - 0.06 * k;
        headRot = -0.09 * k;
        swordArmRot = -2.25 * k;
        leftArmRot = -0.3 * k;
        legFrontRot = 0.2 * k;
        legBackRot = -0.18 * k;
        pouchRot = 0.2 * k;
        spiritX = -12 * k;
        spiritY = -8 * k;
        spiritRot = -0.3 * k;
        crestAlpha = Math.max(crestAlpha, k);
      } else if (attackProg < 0.5) {
        const k = (attackProg - 0.24) / 0.26;
        bodyX = -10 + 36 * k;
        bodyY = 5 - 8 * k;
        bodyRot = -0.16 + 0.35 * k;
        scaleY = 0.94 + 0.09 * k;
        headRot = -0.09 + 0.18 * k;
        swordArmRot = -2.25 + 3.28 * k;
        leftArmRot = -0.3 + 0.68 * k;
        legFrontRot = 0.2 - 0.58 * k;
        legBackRot = -0.18 + 0.6 * k;
        pouchRot = 0.2 - 0.48 * k;
        spiritX = -12 + 72 * k;
        spiritY = -8 + 30 * k;
        spiritRot = -0.3 + 1.15 * k;
        crestAlpha = 1;
      } else {
        const k = (attackProg - 0.5) / 0.5;
        bodyX = 26 * (1 - k);
        bodyY = -3 * (1 - k);
        bodyRot = 0.19 * (1 - k);
        scaleY = 1.03 - 0.03 * k;
        headRot = 0.09 * (1 - k);
        swordArmRot = 1.03 * (1 - k);
        leftArmRot = 0.38 * (1 - k);
        legFrontRot = -0.38 * (1 - k);
        legBackRot = 0.42 * (1 - k);
        pouchRot = -0.28 * (1 - k);
        spiritX = 60 * (1 - k);
        spiritY = 22 * (1 - k);
        spiritRot = 0.85 * (1 - k);
        crestAlpha = Math.max(crestAlpha, 1 - k);
      }
    } else if (isWalking) {
      const wp = t * 14;
      const swing = Math.sin(wp);
      bodyY = 2 - Math.abs(swing) * 5.5;
      bodyRot = 0.085;
      legFrontRot = swing * 0.44;
      legBackRot = -swing * 0.44;
      swordArmRot = -swing * 0.18;
      leftArmRot = swing * 0.28;
      headRot = Math.cos(wp * 2) * 0.03;
      pouchRot = -swing * 0.12;
    } else {
      const breathe = Math.sin(t * 3.5);
      bodyY = (breathe + 1) * 1.25;
      scaleY = 1 - (breathe + 1) * 0.012;
      headRot = breathe * 0.025;
      swordArmRot = breathe * 0.06;
      leftArmRot = -breathe * 0.07;
      pouchRot = breathe * 0.04;
    }

    c.save();
    c.translate(bodyX, bodyY);
    c.rotate(bodyRot);
    c.scale(scaleX, scaleY);

    if (tier === 4) {
      drawTier4Aura(c, t);

      const hoverY = Math.sin(t * 4) * 5;
      c.save();
      c.translate(spiritX, spiritY + hoverY);
      c.rotate(spiritRot);
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 8;

      const sg = c.createLinearGradient(0, -28, 0, 12);
      sg.addColorStop(0, "#ffffff");
      sg.addColorStop(0.5, "#38bdf8");
      sg.addColorStop(1, "#e879f9");

      for (const [bx, by, br] of [[-44, -84, 0.49], [-26, -108, 0.63]]) {
        c.save();
        c.translate(bx, by);
        c.rotate(br);
        c.fillStyle = sg;
        c.strokeStyle = "#ffffff";
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(0, -28);
        c.lineTo(4, -6);
        c.lineTo(0, 12);
        c.lineTo(-4, -6);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = "#fde047";
        c.beginPath();
        c.moveTo(-8, -4);
        c.lineTo(8, -4);
        c.lineTo(0, 2);
        c.closePath();
        c.fill();
        c.restore();
      }
      c.restore();
    }

    // 1. 背後劍鞘
    c.save();
    const scGrad = c.createLinearGradient(-30, -86, 44, -13);
    scGrad.addColorStop(0, "#c45c43");
    scGrad.addColorStop(1, "#873321");
    c.fillStyle = scGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-30, -78);
    c.lineTo(-20, -86);
    c.lineTo(38, -24);
    c.lineTo(27, -16);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#e2e8f0";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(24, -27);
    c.lineTo(34, -35);
    c.lineTo(44, -21);
    c.quadraticCurveTo(45, -14, 38, -13);
    c.quadraticCurveTo(31, -14, 24, -27);
    c.closePath();
    c.fill();
    c.stroke();

    c.save();
    c.translate(-25, -82);
    c.rotate((-40 * Math.PI) / 180);
    c.fillStyle = "#94a3b8";
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(0, 0, 7, 3.5, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
    c.restore();

    // 2. 左手（含紋章）
    c.save();
    c.translate(16, -48);
    c.rotate(leftArmRot);
    c.strokeStyle = OL;
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(-3, 0);
    c.quadraticCurveTo(10, 10, 14, 2);
    c.quadraticCurveTo(16, -4, 14, -6);
    c.stroke();
    c.strokeStyle = "#4f4e4d";
    c.lineWidth = 6.5;
    c.stroke();

    const skinGrad = c.createLinearGradient(0, -14, 0, 4);
    skinGrad.addColorStop(0, "#f7cfa6");
    skinGrad.addColorStop(1, "#e2aa7a");
    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(9, -9);
    c.quadraticCurveTo(15, -14, 21, -9);
    c.quadraticCurveTo(23, -3, 19, 2);
    c.quadraticCurveTo(12, 3, 9, -3);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#b47b4d";
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(14, -10);
    c.lineTo(14, -5);
    c.moveTo(17, -10);
    c.lineTo(17, -5);
    c.stroke();

    c.strokeStyle = "#7c2d12";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(12, -4);
    c.lineTo(15, -1);
    c.lineTo(18, -4);
    c.moveTo(15, -6);
    c.lineTo(15, 0);
    c.stroke();

    if (crestAlpha > 0) {
      c.save();
      c.globalAlpha = crestAlpha;
      c.shadowColor = "#fde047";
      c.shadowBlur = 8;
      c.strokeStyle = "#fde047";
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(12, -4);
      c.lineTo(15, -1);
      c.lineTo(18, -4);
      c.moveTo(15, -6);
      c.lineTo(15, 0);
      c.stroke();
      c.restore();
    }
    c.restore();

    // 3. 雙腳與戰靴
    c.save();
    c.translate(8, -28);
    drawLegAndBoot(c, legBackRot, false);
    c.restore();

    c.save();
    c.translate(-8, -28);
    drawLegAndBoot(c, legFrontRot, true);
    c.restore();

    // 4. 紫色長袍、斜背皮帶與帆布小包
    const coatGrad = c.createLinearGradient(0, -55, 0, -16);
    coatGrad.addColorStop(0, "#b47dc4");
    coatGrad.addColorStop(1, "#7c4d8e");
    c.fillStyle = coatGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-16, -55);
    c.lineTo(16, -55);
    c.lineTo(24, -16);
    c.lineTo(5, -16);
    c.lineTo(3, -33);
    c.lineTo(-1, -33);
    c.lineTo(-3, -16);
    c.lineTo(-22, -16);
    c.closePath();
    c.fill();
    c.stroke();

    const mauveGrad = c.createLinearGradient(0, -55, 0, -16);
    mauveGrad.addColorStop(0, "#ab8b92");
    mauveGrad.addColorStop(1, "#7e6168");
    c.fillStyle = mauveGrad;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-4, -54);
    c.lineTo(6, -54);
    c.lineTo(8, -16);
    c.lineTo(3, -16);
    c.lineTo(2, -33);
    c.lineTo(-2, -33);
    c.lineTo(-3, -16);
    c.lineTo(-7, -16);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#c8ac7a";
    c.lineWidth = 1.2;
    for (const cy of [-51, -43, -36, -23]) {
      c.beginPath();
      c.roundRect(-5, cy, 10, 3, 1);
      c.fill();
      c.stroke();
    }

    c.fillStyle = mauveGrad;
    c.lineWidth = 2.1;
    c.beginPath();
    c.moveTo(-19, -54);
    c.quadraticCurveTo(-10, -58, 0, -56);
    c.quadraticCurveTo(11, -58, 19, -54);
    c.lineTo(15, -45);
    c.quadraticCurveTo(0, -46, -15, -45);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#9b67ab";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-10, -58);
    c.lineTo(10, -58);
    c.lineTo(9, -53);
    c.lineTo(-9, -53);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#8b6245";
    c.lineWidth = 1.8;
    c.beginPath();
    c.roundRect(-17, -35, 35, 5, 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#e2e8f0";
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(-8, -32.5, 3, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    const strapGrad = c.createLinearGradient(-16, -56, 18, -29);
    strapGrad.addColorStop(0, "#dcc392");
    strapGrad.addColorStop(1, "#ab8d5c");
    c.fillStyle = strapGrad;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-16, -53);
    c.lineTo(-10, -56);
    c.lineTo(18, -33);
    c.lineTo(13, -29);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(-3, -43, 4.2, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = OL;
    c.lineWidth = 0.9;
    c.stroke();

    c.save();
    c.translate(10, -32);
    c.rotate(pouchRot);
    c.fillStyle = "#d5cea6";
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-6, 0);
    c.lineTo(12, 0);
    c.lineTo(14, 15);
    c.quadraticCurveTo(3, 18, -7, 15);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#e2dcb8";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-7, 0);
    c.lineTo(13, 0);
    c.lineTo(13, 8);
    c.quadraticCurveTo(3, 11, -7, 8);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#7c563b";
    c.lineWidth = 1.2;
    c.beginPath();
    c.roundRect(1, 6, 5, 3, 1.5);
    c.fill();
    c.stroke();
    c.restore();

    // 5. 頭部
    c.save();
    c.translate(0, -58);
    c.rotate(headRot);

    c.fillStyle = "#7b6d4d";
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-25, -46);
    c.lineTo(-28, 3);
    c.lineTo(24, 3);
    c.lineTo(23, -46);
    c.closePath();
    c.fill();
    c.stroke();

    const faceGrad = c.createLinearGradient(0, -52, 0, -2);
    faceGrad.addColorStop(0, "#f7cfa6");
    faceGrad.addColorStop(1, "#e2aa7a");
    c.fillStyle = faceGrad;
    c.beginPath();
    c.moveTo(-20, -40);
    c.bezierCurveTo(-21, -18, -11, -4, 3, -2);
    c.bezierCurveTo(17, -2, 23, -15, 22, -38);
    c.bezierCurveTo(21, -52, -19, -54, -20, -40);
    c.closePath();
    c.fill();
    c.stroke();

    if (isHurt) {
      c.strokeStyle = OL;
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-9, -28);
      c.lineTo(0, -24);
      c.lineTo(-9, -20);
      c.moveTo(18, -28);
      c.lineTo(9, -24);
      c.lineTo(18, -20);
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-13, -19);
      c.quadraticCurveTo(-16, -14, -13, -12);
      c.quadraticCurveTo(-10, -14, -13, -19);
      c.fill();
      c.stroke();

      c.strokeStyle = "#7c2d12";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(0, -10);
      c.quadraticCurveTo(3, -13, 6, -10);
      c.quadraticCurveTo(9, -7, 12, -10);
      c.stroke();
    } else {
      const isBlinking = (t % 4) > 3.84 && slashTimer <= 0;
      const eyeScaleY = isBlinking ? 0.1 : 1;

      c.save();
      c.translate(0, -24);
      c.scale(1, eyeScaleY);

      c.fillStyle = "#ffffff";
      c.fillRect(-9, -4, 10, 8);
      c.fillStyle = "#2f92a3";
      c.beginPath();
      c.ellipse(-3.5, 0, 3.8, 4.5, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#0f172a";
      c.beginPath();
      c.arc(-3.2, 0.3, 1.9, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(-5, -1.5, 1.4, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = "#ffffff";
      c.fillRect(9, -4, 8.5, 8);
      c.fillStyle = "#2f92a3";
      c.beginPath();
      c.ellipse(13.3, 0, 3.2, 4.3, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#0f172a";
      c.beginPath();
      c.arc(13.5, 0.3, 1.7, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(12.1, -1.4, 1.2, 0, Math.PI * 2);
      c.fill();
      c.restore();

      c.strokeStyle = OL;
      c.lineWidth = 2.7;
      c.beginPath();
      c.moveTo(-11, -31);
      c.lineTo(2, -28);
      c.moveTo(8, -28);
      c.lineTo(20, -31);
      c.stroke();

      c.strokeStyle = "#b47b4d";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(6, -18);
      c.lineTo(8, -14);
      c.lineTo(5, -14);
      c.stroke();

      c.strokeStyle = "#7c2d12";
      c.lineWidth = 1.9;
      c.beginPath();
      c.moveTo(1, -9);
      c.quadraticCurveTo(7, -7, 12, -10);
      c.stroke();
    }

    const hairGrad = c.createLinearGradient(0, -60, 0, 3);
    hairGrad.addColorStop(0, "#ddd2b5");
    hairGrad.addColorStop(0.55, "#bfb08a");
    hairGrad.addColorStop(1, "#8d7e5b");
    c.fillStyle = hairGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;

    c.beginPath();
    c.moveTo(1, -59);
    c.bezierCurveTo(-14, -60, -27, -50, -27, -34);
    c.lineTo(-28, 2);
    c.quadraticCurveTo(-21, 4, -14, 1);
    c.lineTo(-13, -36);
    c.quadraticCurveTo(-11, -48, 1, -50);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(1, -59);
    c.bezierCurveTo(16, -60, 26, -50, 26, -34);
    c.lineTo(25, 1);
    c.quadraticCurveTo(20, 3, 16, 0);
    c.lineTo(18, -36);
    c.quadraticCurveTo(16, -48, 1, -50);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "rgba(92, 80, 53, 0.75)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-22, -44); c.lineTo(-23, -2);
    c.moveTo(-18, -46); c.lineTo(-18, -1);
    c.moveTo(19, -46);  c.lineTo(20, -2);
    c.moveTo(22, -42);  c.lineTo(23, -1);
    c.stroke();

    c.strokeStyle = "rgba(245, 238, 220, 0.7)";
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-18, -51); c.quadraticCurveTo(-10, -54, -4, -52);
    c.moveTo(7, -52);   c.quadraticCurveTo(13, -54, 19, -50);
    c.stroke();

    c.restore();

    // 6. 持劍右手
    c.save();
    c.translate(-16, -48);
    c.rotate(swordArmRot);

    c.strokeStyle = OL;
    c.lineWidth = 10.5;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(12, 10, 26, 10);
    c.stroke();
    c.strokeStyle = "#4f4e4d";
    c.lineWidth = 7;
    c.stroke();

    drawWeapon(c, tier, t);

    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(26, 10, 5.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.restore();
    c.restore();

    if (slashTimer > 0) {
      drawSlashVFX(c, tier, attackProg, "right");
    }

    if (isHurt) {
      drawHurtOverlay(c, hurtTimer);
    }
  }

  // ==================== 正面 (down) 繪製 ====================
  function drawHeroDown(c, tier, t, hurtTimer, slashTimer, isWalking) {
    const OL = "#1e293b";

    let bodyY = 0;
    let bodyRot = 0;
    let scaleY = 1;
    let headY = 0;
    let headRot = 0;
    let legRPhase = 0;
    let legLPhase = 0;
    let pouchRot = 0;
    let spiritY = 0;
    let spiritScale = 1;
    let crestAlpha = tier === 4 ? 0.9 : 0;
    let attackProg = 0;
    const isHurt = hurtTimer > 0;

    // 手部位置與劍角度
    let rHandX = -7;
    let rHandY = 16;
    let swordRot = -0.68;
    let lHandX = 7;
    let lHandY = 16;

    const breathe = Math.sin(t * 3.5);

    if (isHurt) {
      const hp = Math.max(0, Math.min(1, 1 - hurtTimer));
      const bump = Math.sin(hp * Math.PI);
      bodyY = -bump * 10;
      scaleY = 1 - bump * 0.08;
      headY = bump * 2;
      headRot = -bump * 0.08;
      rHandX = -11 - bump * 3;
      rHandY = 7 - bump * 4;
      swordRot = -1.1 - bump * 0.25;
      lHandX = 11 + bump * 3;
      lHandY = 7 - bump * 4;
      pouchRot = bump * 0.25;
    } else if (slashTimer > 0) {
      attackProg = Math.max(0, Math.min(1, 1 - slashTimer));
      if (attackProg < 0.24) {
        const k = attackProg / 0.24;
        bodyY = 5 * k;
        bodyRot = -0.09 * k;
        scaleY = 1 - 0.06 * k;
        headRot = -0.06 * k;
        rHandX = -7 - 6 * k;
        rHandY = 16 - 16 * k;
        swordRot = -0.68 - 0.65 * k;
        lHandX = 7 + 4 * k;
        lHandY = 16 - 4 * k;
        pouchRot = 0.16 * k;
        spiritY = -6 * k;
        crestAlpha = Math.max(crestAlpha, k);
      } else if (attackProg < 0.5) {
        const k = (attackProg - 0.24) / 0.26;
        bodyY = 5 + 4 * k;
        bodyRot = -0.09 + 0.19 * k;
        scaleY = 0.94 + 0.08 * k;
        headRot = -0.06 + 0.12 * k;
        rHandX = -13 + 48 * k;
        rHandY = Math.sin(k * Math.PI) * 18 + 4 * k;
        swordRot = -1.33 - 3.42 * k;
        lHandX = 11 - 2 * k;
        lHandY = 12 - 6 * k;
        pouchRot = 0.16 - 0.36 * k;
        spiritY = -6 + 22 * k;
        spiritScale = 1 + 0.14 * k;
        crestAlpha = 1;
      } else {
        const k = (attackProg - 0.5) / 0.5;
        bodyY = 9 * (1 - k);
        bodyRot = 0.1 * (1 - k);
        scaleY = 1.02 - 0.02 * k;
        headRot = 0.06 * (1 - k);
        rHandX = 35 - 42 * k;
        rHandY = 4 + 12 * k;
        swordRot = -4.75 + 4.07 * k;
        lHandX = 9 - 2 * k;
        lHandY = 6 + 10 * k;
        pouchRot = -0.2 * (1 - k);
        spiritY = 16 * (1 - k);
        spiritScale = 1.14 - 0.14 * k;
        crestAlpha = Math.max(crestAlpha, 1 - k);
      }
    } else if (isWalking) {
      const wp = t * 14;
      const swing = Math.sin(wp);
      bodyY = 1.5 - Math.abs(swing) * 4.5;
      bodyRot = swing * 0.045;
      legRPhase = swing;
      legLPhase = -swing;
      rHandX = -7;
      rHandY = 16 + swing * 5;
      swordRot = -0.68 - swing * 0.14;
      lHandX = 7;
      lHandY = 16 - swing * 5;
      headRot = Math.cos(wp * 2) * 0.025;
      pouchRot = -swing * 0.12;
    } else {
      bodyY = (breathe + 1) * 1.25;
      scaleY = 1 - (breathe + 1) * 0.012;
      rHandY = 16 + breathe * 1.2;
      swordRot = -0.68 + breathe * 0.045;
      lHandY = 16 + breathe * 1.2;
      headRot = breathe * 0.02;
      pouchRot = breathe * 0.04;
    }

    c.save();
    c.translate(0, bodyY);
    c.rotate(bodyRot);
    c.scale(1, scaleY);

    if (tier === 4) {
      drawTier4Aura(c, t);
      drawTier4SpiritsFrontBack(c, t, spiritY, spiritScale);
    }

    // 1. 背後斜掛劍鞘（從右肩後方斜插到左腰後方）
    c.save();
    const scGrad = c.createLinearGradient(-26, -78, 22, -20);
    scGrad.addColorStop(0, "#c45c43");
    scGrad.addColorStop(1, "#873321");
    c.fillStyle = scGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-27, -75);
    c.lineTo(-17, -81);
    c.lineTo(25, -24);
    c.lineTo(15, -18);
    c.closePath();
    c.fill();
    c.stroke();

    c.save();
    c.translate(-22, -78);
    c.rotate((-35 * Math.PI) / 180);
    c.fillStyle = "#94a3b8";
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(0, 0, 6.5, 3.2, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
    c.restore();

    // 2. 後腦勺髮底
    c.fillStyle = "#7b6d4d";
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-24, -104 + headY);
    c.lineTo(-27, -55 + headY);
    c.lineTo(27, -55 + headY);
    c.lineTo(24, -104 + headY);
    c.closePath();
    c.fill();
    c.stroke();

    // 3. 雙腳與戰靴
    c.save();
    c.translate(-8, -28);
    drawFrontBackLeg(c, legRPhase, false);
    c.restore();

    c.save();
    c.translate(8, -28);
    drawFrontBackLeg(c, legLPhase, false);
    c.restore();

    // 4. 紫色長袍、門襟、披肩、腰帶、斜背帶與小包
    const coatGrad = c.createLinearGradient(0, -55, 0, -16);
    coatGrad.addColorStop(0, "#b47dc4");
    coatGrad.addColorStop(1, "#7c4d8e");
    c.fillStyle = coatGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-17, -55);
    c.lineTo(17, -55);
    c.lineTo(23, -16);
    c.lineTo(3, -16);
    c.lineTo(2, -32);
    c.lineTo(-2, -32);
    c.lineTo(-3, -16);
    c.lineTo(-23, -16);
    c.closePath();
    c.fill();
    c.stroke();

    const mauveGrad = c.createLinearGradient(0, -55, 0, -16);
    mauveGrad.addColorStop(0, "#ab8b92");
    mauveGrad.addColorStop(1, "#7e6168");
    c.fillStyle = mauveGrad;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-5, -54);
    c.lineTo(5, -54);
    c.lineTo(6.5, -16);
    c.lineTo(2.5, -16);
    c.lineTo(1.5, -32);
    c.lineTo(-1.5, -32);
    c.lineTo(-2.5, -16);
    c.lineTo(-6.5, -16);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#c8ac7a";
    c.lineWidth = 1.2;
    for (const cy of [-51, -43, -36, -23]) {
      c.beginPath();
      c.roundRect(-4.5, cy, 9, 2.8, 1);
      c.fill();
      c.stroke();
    }

    // 披肩領片
    c.fillStyle = mauveGrad;
    c.lineWidth = 2.1;
    c.beginPath();
    c.moveTo(-20, -54);
    c.quadraticCurveTo(-10, -58, 0, -55);
    c.quadraticCurveTo(10, -58, 20, -54);
    c.lineTo(16, -45);
    c.quadraticCurveTo(0, -44, -16, -45);
    c.closePath();
    c.fill();
    c.stroke();

    // 立領
    c.fillStyle = "#9b67ab";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-9, -58);
    c.lineTo(9, -58);
    c.lineTo(8, -53);
    c.lineTo(-8, -53);
    c.closePath();
    c.fill();
    c.stroke();

    // 腰帶與銀釦
    c.fillStyle = "#8b6245";
    c.lineWidth = 1.8;
    c.beginPath();
    c.roundRect(-18, -35, 36, 5, 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#e2e8f0";
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(-4, -32.5, 3, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // 斜背帶
    const strapGrad = c.createLinearGradient(-15, -55, 17, -29);
    strapGrad.addColorStop(0, "#dcc392");
    strapGrad.addColorStop(1, "#ab8d5c");
    c.fillStyle = strapGrad;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-16, -53);
    c.lineTo(-10, -56);
    c.lineTo(19, -33);
    c.lineTo(14, -29);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#cbd5e1";
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(-1, -43, 4, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = OL;
    c.lineWidth = 0.9;
    c.stroke();

    // 帆布小包（掛在勇者左側腰間，即畫面右側 +x）
    c.save();
    c.translate(15, -32);
    c.rotate(pouchRot);
    c.fillStyle = "#d5cea6";
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-5, 0);
    c.lineTo(9, 0);
    c.lineTo(10, 14);
    c.quadraticCurveTo(2, 17, -6, 14);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#e2dcb8";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-6, 0);
    c.lineTo(10, 0);
    c.lineTo(10, 7.5);
    c.quadraticCurveTo(2, 10, -6, 7.5);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#7c563b";
    c.lineWidth = 1.2;
    c.beginPath();
    c.roundRect(0.5, 5.5, 4.5, 2.8, 1.4);
    c.fill();
    c.stroke();
    c.restore();

    const skinGrad = c.createLinearGradient(0, -10, 0, 8);
    skinGrad.addColorStop(0, "#f7cfa6");
    skinGrad.addColorStop(1, "#e2aa7a");

    // 5. 左手（畫面右側 +x，含手背紋章）
    c.save();
    c.translate(17, -48);
    c.strokeStyle = OL;
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(lHandX * 0.65, lHandY * 0.5, lHandX, lHandY);
    c.stroke();
    c.strokeStyle = "#4f4e4d";
    c.lineWidth = 6.5;
    c.stroke();

    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(lHandX, lHandY + 1, 5.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // 手上紋章
    c.strokeStyle = "#7c2d12";
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(lHandX - 2.5, lHandY);
    c.lineTo(lHandX, lHandY + 2.5);
    c.lineTo(lHandX + 2.5, lHandY);
    c.moveTo(lHandX, lHandY - 2);
    c.lineTo(lHandX, lHandY + 3.2);
    c.stroke();

    if (crestAlpha > 0) {
      c.save();
      c.globalAlpha = crestAlpha;
      c.shadowColor = "#fde047";
      c.shadowBlur = 8;
      c.strokeStyle = "#fde047";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(lHandX - 2.5, lHandY);
      c.lineTo(lHandX, lHandY + 2.5);
      c.lineTo(lHandX + 2.5, lHandY);
      c.moveTo(lHandX, lHandY - 2);
      c.lineTo(lHandX, lHandY + 3.2);
      c.stroke();
      c.restore();
    }
    c.restore();

    // 6. 頭部（正面可愛五官與中分金髮）
    c.save();
    c.translate(0, -58 + headY);
    c.rotate(headRot);

    const faceGrad = c.createLinearGradient(0, -52, 0, -2);
    faceGrad.addColorStop(0, "#f7cfa6");
    faceGrad.addColorStop(1, "#e2aa7a");
    c.fillStyle = faceGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-21, -38);
    c.bezierCurveTo(-22, -16, -12, -2, 0, -2);
    c.bezierCurveTo(12, -2, 22, -16, 21, -38);
    c.bezierCurveTo(20, -53, -20, -53, -21, -38);
    c.closePath();
    c.fill();
    c.stroke();

    if (isHurt) {
      c.strokeStyle = OL;
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-14, -28);
      c.lineTo(-6, -24);
      c.lineTo(-14, -20);
      c.moveTo(14, -28);
      c.lineTo(6, -24);
      c.lineTo(14, -20);
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-16, -18);
      c.quadraticCurveTo(-19, -13, -16, -11);
      c.quadraticCurveTo(-13, -13, -16, -18);
      c.fill();
      c.stroke();

      c.strokeStyle = "#7c2d12";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(-6, -10);
      c.quadraticCurveTo(-3, -13, 0, -10);
      c.quadraticCurveTo(3, -7, 6, -10);
      c.stroke();
    } else {
      const isBlinking = (t % 4) > 3.84 && slashTimer <= 0;
      const eyeScaleY = isBlinking ? 0.1 : 1;

      c.save();
      c.translate(0, -24);
      c.scale(1, eyeScaleY);

      for (const sx of [-9.5, 9.5]) {
        c.fillStyle = "#ffffff";
        c.fillRect(sx - 4.8, -4, 9.6, 8);
        c.fillStyle = "#2f92a3";
        c.beginPath();
        c.ellipse(sx, 0, 3.6, 4.4, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#0f172a";
        c.beginPath();
        c.arc(sx, 0.3, 1.8, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(sx - 1.4, -1.5, 1.3, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();

      // 眉毛
      c.strokeStyle = OL;
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-15.5, -31.5);
      c.lineTo(-4.5, -28.5);
      c.moveTo(4.5, -28.5);
      c.lineTo(15.5, -31.5);
      c.stroke();

      // 小鼻子與微笑
      c.strokeStyle = "#b47b4d";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(0, -17.5);
      c.lineTo(1.2, -14.5);
      c.lineTo(-0.5, -14.2);
      c.stroke();

      c.strokeStyle = "#7c2d12";
      c.lineWidth = 1.9;
      c.beginPath();
      c.moveTo(-4.5, -9.5);
      c.quadraticCurveTo(0, -7, 4.5, -9.5);
      c.stroke();
    }

    // 正面頭髮
    const hairGrad = c.createLinearGradient(0, -60, 0, 4);
    hairGrad.addColorStop(0, "#ddd2b5");
    hairGrad.addColorStop(0.55, "#bfb08a");
    hairGrad.addColorStop(1, "#8d7e5b");
    c.fillStyle = hairGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;

    // 左側瀏海與鬢髮
    c.beginPath();
    c.moveTo(0, -59);
    c.bezierCurveTo(-15, -60, -27, -50, -27, -33);
    c.lineTo(-27, 2);
    c.quadraticCurveTo(-20, 4, -14, 0);
    c.lineTo(-14, -35);
    c.quadraticCurveTo(-11, -46, 0, -49);
    c.closePath();
    c.fill();
    c.stroke();

    // 右側瀏海與鬢髮
    c.beginPath();
    c.moveTo(0, -59);
    c.bezierCurveTo(15, -60, 27, -50, 27, -33);
    c.lineTo(27, 2);
    c.quadraticCurveTo(20, 4, 14, 0);
    c.lineTo(14, -35);
    c.quadraticCurveTo(11, -46, 0, -49);
    c.closePath();
    c.fill();
    c.stroke();

    // 中央分線小瀏海
    c.beginPath();
    c.moveTo(-6, -54);
    c.quadraticCurveTo(-3, -38, -1, -33);
    c.quadraticCurveTo(1, -40, 2, -48);
    c.quadraticCurveTo(5, -39, 7, -34);
    c.quadraticCurveTo(9, -45, 7, -54);
    c.closePath();
    c.fill();
    c.stroke();

    // 髮絲紋理與高光
    c.strokeStyle = "rgba(92, 80, 53, 0.75)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-22, -44); c.lineTo(-22, -2);
    c.moveTo(-18, -46); c.lineTo(-18, -1);
    c.moveTo(18, -46);  c.lineTo(18, -1);
    c.moveTo(22, -44);  c.lineTo(22, -2);
    c.stroke();

    c.strokeStyle = "rgba(245, 238, 220, 0.72)";
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-18, -51); c.quadraticCurveTo(-11, -54, -5, -52);
    c.moveTo(5, -52);   c.quadraticCurveTo(11, -54, 18, -51);
    c.stroke();

    c.restore();

    // 7. 持劍右手（畫面左側 -x）
    c.save();
    c.translate(-17, -48);

    c.strokeStyle = OL;
    c.lineWidth = 10.5;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(rHandX * 0.6, rHandY * 0.65, rHandX, rHandY);
    c.stroke();
    c.strokeStyle = "#4f4e4d";
    c.lineWidth = 7;
    c.stroke();

    c.save();
    c.translate(rHandX, rHandY);
    c.rotate(swordRot);
    drawWeaponCore(c, tier, t);
    c.restore();

    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(rHandX, rHandY, 5.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    c.restore();
    c.restore();

    if (slashTimer > 0) {
      drawSlashVFX(c, tier, attackProg, "down");
    }

    if (isHurt) {
      drawHurtOverlay(c, hurtTimer);
    }
  }

  // ==================== 背面 (up) 繪製 ====================
  function drawHeroUp(c, tier, t, hurtTimer, slashTimer, isWalking) {
    const OL = "#1e293b";

    let bodyY = 0;
    let bodyRot = 0;
    let scaleY = 1;
    let headY = 0;
    let headRot = 0;
    let legLPhase = 0;
    let legRPhase = 0;
    let pouchRot = 0;
    let spiritY = 0;
    let spiritScale = 1;
    let crestAlpha = tier === 4 ? 0.9 : 0;
    let attackProg = 0;
    const isHurt = hurtTimer > 0;

    // 背面左右對調：右手在畫面右側(+x)、左手在畫面左側(-x)
    let rHandX = 7;
    let rHandY = 16;
    let swordRot = 0.68;
    let lHandX = -7;
    let lHandY = 16;

    const breathe = Math.sin(t * 3.5);

    if (isHurt) {
      const hp = Math.max(0, Math.min(1, 1 - hurtTimer));
      const bump = Math.sin(hp * Math.PI);
      bodyY = bump * 7;
      scaleY = 1 - bump * 0.08;
      headY = bump * 3;
      rHandX = 11 + bump * 3;
      rHandY = 7 - bump * 4;
      swordRot = 1.1 + bump * 0.25;
      lHandX = -11 - bump * 3;
      lHandY = 7 - bump * 4;
      pouchRot = -bump * 0.25;
    } else if (slashTimer > 0) {
      attackProg = Math.max(0, Math.min(1, 1 - slashTimer));
      if (attackProg < 0.24) {
        const k = attackProg / 0.24;
        bodyY = 4 * k;
        bodyRot = 0.09 * k;
        scaleY = 1 - 0.06 * k;
        headRot = 0.05 * k;
        rHandX = 7 + 7 * k;
        rHandY = 16 - 8 * k;
        swordRot = 0.68 + 0.72 * k;
        lHandX = -7 - 4 * k;
        lHandY = 16 - 4 * k;
        pouchRot = -0.15 * k;
        spiritY = 4 * k;
        crestAlpha = Math.max(crestAlpha, k);
      } else if (attackProg < 0.5) {
        const k = (attackProg - 0.24) / 0.26;
        bodyY = 4 - 10 * k;
        bodyRot = 0.09 - 0.19 * k;
        scaleY = 0.94 + 0.09 * k;
        headRot = 0.05 - 0.11 * k;
        rHandX = 14 - 46 * k;
        rHandY = 8 - Math.sin(k * Math.PI) * 18 - 10 * k;
        swordRot = 1.4 - 2.85 * k;
        lHandX = -11 + 2 * k;
        lHandY = 12 - 6 * k;
        pouchRot = -0.15 + 0.35 * k;
        spiritY = 4 - 24 * k;
        spiritScale = 1 + 0.14 * k;
        crestAlpha = 1;
      } else {
        const k = (attackProg - 0.5) / 0.5;
        bodyY = -6 * (1 - k);
        bodyRot = -0.1 * (1 - k);
        scaleY = 1.03 - 0.03 * k;
        headRot = -0.06 * (1 - k);
        rHandX = -32 + 39 * k;
        rHandY = -2 + 18 * k;
        swordRot = -1.45 + 2.13 * k;
        lHandX = -9 + 2 * k;
        lHandY = 6 + 10 * k;
        pouchRot = 0.2 * (1 - k);
        spiritY = -20 * (1 - k);
        spiritScale = 1.14 - 0.14 * k;
        crestAlpha = Math.max(crestAlpha, 1 - k);
      }
    } else if (isWalking) {
      const wp = t * 14;
      const swing = Math.sin(wp);
      bodyY = 1.5 - Math.abs(swing) * 4.5;
      bodyRot = -swing * 0.045;
      legLPhase = swing;
      legRPhase = -swing;
      rHandX = 7;
      rHandY = 16 - swing * 5;
      swordRot = 0.68 + swing * 0.14;
      lHandX = -7;
      lHandY = 16 + swing * 5;
      headRot = Math.cos(wp * 2) * 0.025;
      pouchRot = swing * 0.12;
    } else {
      bodyY = (breathe + 1) * 1.25;
      scaleY = 1 - (breathe + 1) * 0.012;
      rHandY = 16 + breathe * 1.2;
      swordRot = 0.68 - breathe * 0.045;
      lHandY = 16 + breathe * 1.2;
      headRot = breathe * 0.02;
      pouchRot = breathe * 0.04;
    }

    // 背面斬擊刀光畫在人物後方（代表向前上方揮斬）
    if (slashTimer > 0) {
      drawSlashVFX(c, tier, attackProg, "up");
    }

    c.save();
    c.translate(0, bodyY);
    c.rotate(bodyRot);
    c.scale(1, scaleY);

    if (tier === 4) {
      drawTier4Aura(c, t);
    }

    const skinGrad = c.createLinearGradient(0, -10, 0, 8);
    skinGrad.addColorStop(0, "#f7cfa6");
    skinGrad.addColorStop(1, "#e2aa7a");

    // 1. 雙腳與戰靴（背面視角）
    c.save();
    c.translate(-8, -28);
    drawFrontBackLeg(c, legLPhase, true);
    c.restore();

    c.save();
    c.translate(8, -28);
    drawFrontBackLeg(c, legRPhase, true);
    c.restore();

    // 2. 左手（畫面左側 -x，在身體稍前方）
    c.save();
    c.translate(-17, -48);
    c.strokeStyle = OL;
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(lHandX * 0.65, lHandY * 0.5, lHandX, lHandY);
    c.stroke();
    c.strokeStyle = "#4f4e4d";
    c.lineWidth = 6.5;
    c.stroke();

    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(lHandX, lHandY + 1, 5.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    if (crestAlpha > 0) {
      c.save();
      c.globalAlpha = crestAlpha * 0.7;
      c.shadowColor = "#fde047";
      c.shadowBlur = 8;
      c.fillStyle = "#fde047";
      c.beginPath();
      c.arc(lHandX, lHandY + 1, 2.2, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
    c.restore();

    // 3. 持劍右手（畫面右側 +x）
    c.save();
    c.translate(17, -48);

    c.save();
    c.translate(rHandX, rHandY);
    c.rotate(swordRot);
    drawWeaponCore(c, tier, t);
    c.restore();

    c.strokeStyle = OL;
    c.lineWidth = 10.5;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(rHandX * 0.6, rHandY * 0.65, rHandX, rHandY);
    c.stroke();
    c.strokeStyle = "#4f4e4d";
    c.lineWidth = 7;
    c.stroke();

    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(rHandX, rHandY, 5.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();

    // 4. 紫色長袍背面、披肩、腰帶、斜背帶與小包
    const coatGrad = c.createLinearGradient(0, -55, 0, -16);
    coatGrad.addColorStop(0, "#a870b8");
    coatGrad.addColorStop(1, "#724384");
    c.fillStyle = coatGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-17, -55);
    c.lineTo(17, -55);
    c.lineTo(23, -16);
    c.lineTo(2, -16);
    c.lineTo(0, -30);
    c.lineTo(-2, -16);
    c.lineTo(-23, -16);
    c.closePath();
    c.fill();
    c.stroke();

    // 背面衣服皺摺線
    c.strokeStyle = "#5c346b";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-8, -31); c.lineTo(-10, -18);
    c.moveTo(8, -31);  c.lineTo(10, -18);
    c.stroke();

    // 披肩背面
    const mauveGrad = c.createLinearGradient(0, -55, 0, -44);
    mauveGrad.addColorStop(0, "#ab8b92");
    mauveGrad.addColorStop(1, "#7e6168");
    c.fillStyle = mauveGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.1;
    c.beginPath();
    c.moveTo(-20, -54);
    c.quadraticCurveTo(0, -57, 20, -54);
    c.lineTo(17, -44);
    c.quadraticCurveTo(0, -41, -17, -44);
    c.closePath();
    c.fill();
    c.stroke();

    // 背面立領
    c.fillStyle = "#9b67ab";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-9, -58);
    c.lineTo(9, -58);
    c.lineTo(8, -53);
    c.lineTo(-8, -53);
    c.closePath();
    c.fill();
    c.stroke();

    // 腰帶背面
    c.fillStyle = "#8b6245";
    c.lineWidth = 1.8;
    c.beginPath();
    c.roundRect(-18, -35, 36, 5, 2);
    c.fill();
    c.stroke();

    // 背面斜背帶（從右肩 +x 斜背至左腰 -x）
    const strapGrad = c.createLinearGradient(15, -55, -17, -29);
    strapGrad.addColorStop(0, "#dcc392");
    strapGrad.addColorStop(1, "#ab8d5c");
    c.fillStyle = strapGrad;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(16, -53);
    c.lineTo(10, -56);
    c.lineTo(-19, -33);
    c.lineTo(-14, -29);
    c.closePath();
    c.fill();
    c.stroke();

    // 帆布小包（掛在左側腰間，即畫面左側 -x）
    c.save();
    c.translate(-15, -32);
    c.rotate(pouchRot);
    c.fillStyle = "#d5cea6";
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-9, 0);
    c.lineTo(5, 0);
    c.lineTo(6, 14);
    c.quadraticCurveTo(-2, 17, -10, 14);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#e2dcb8";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-10, 0);
    c.lineTo(6, 0);
    c.lineTo(6, 7.5);
    c.quadraticCurveTo(-2, 10, -10, 7.5);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#7c563b";
    c.lineWidth = 1.2;
    c.beginPath();
    c.roundRect(-4.5, 5.5, 4.5, 2.8, 1.4);
    c.fill();
    c.stroke();
    c.restore();

    // 5. 背後劍鞘（正面朝向鏡頭，最顯眼！）
    c.save();
    const scGrad = c.createLinearGradient(28, -80, -24, -18);
    scGrad.addColorStop(0, "#c45c43");
    scGrad.addColorStop(1, "#873321");
    c.fillStyle = scGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(27, -75);
    c.lineTo(17, -81);
    c.lineTo(-27, -23);
    c.lineTo(-17, -17);
    c.closePath();
    c.fill();
    c.stroke();

    // 劍鞘末端銀套
    c.fillStyle = "#e2e8f0";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-15, -24);
    c.lineTo(-25, -31);
    c.lineTo(-31, -21);
    c.quadraticCurveTo(-30, -15, -24, -14);
    c.quadraticCurveTo(-18, -16, -15, -24);
    c.closePath();
    c.fill();
    c.stroke();

    // 劍鞘頂端金屬環
    c.save();
    c.translate(22, -78);
    c.rotate((35 * Math.PI) / 180);
    c.fillStyle = "#94a3b8";
    c.lineWidth = 1.8;
    c.beginPath();
    c.ellipse(0, 0, 6.5, 3.2, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.restore();
    c.restore();

    // 6. 頭部（背面完整頭髮造型）
    c.save();
    c.translate(0, -58 + headY);
    c.rotate(headRot);

    // 後頸髮絲陰影底層
    c.fillStyle = "#7b6d4d";
    c.strokeStyle = OL;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-24, -42);
    c.lineTo(-26, 3);
    c.quadraticCurveTo(-14, 7, -6, 3);
    c.quadraticCurveTo(0, 6, 6, 3);
    c.quadraticCurveTo(14, 7, 26, 3);
    c.lineTo(24, -42);
    c.closePath();
    c.fill();
    c.stroke();

    // 主髮體
    const hairGrad = c.createLinearGradient(0, -60, 0, 4);
    hairGrad.addColorStop(0, "#ddd2b5");
    hairGrad.addColorStop(0.58, "#bfb08a");
    hairGrad.addColorStop(1, "#8d7e5b");
    c.fillStyle = hairGrad;
    c.strokeStyle = OL;
    c.lineWidth = 2.2;

    c.beginPath();
    c.moveTo(0, -59);
    c.bezierCurveTo(-18, -60, -28, -48, -28, -30);
    c.lineTo(-28, -1);
    c.quadraticCurveTo(-21, 4, -15, -2);
    c.quadraticCurveTo(-8, 5, -2, -2);
    c.quadraticCurveTo(0, 3, 2, -2);
    c.quadraticCurveTo(8, 5, 15, -2);
    c.quadraticCurveTo(21, 4, 28, -1);
    c.lineTo(28, -30);
    c.bezierCurveTo(28, -48, 18, -60, 0, -59);
    c.closePath();
    c.fill();
    c.stroke();

    // 背面髮絲線條
    c.strokeStyle = "rgba(92, 80, 53, 0.75)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-20, -45); c.lineTo(-22, -3);
    c.moveTo(-11, -48); c.lineTo(-12, -1);
    c.moveTo(0, -50);   c.lineTo(0, -3);
    c.moveTo(11, -48);  c.lineTo(12, -1);
    c.moveTo(20, -45);  c.lineTo(22, -3);
    c.stroke();

    // 頭頂光澤弧線
    c.strokeStyle = "rgba(245, 238, 220, 0.75)";
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(-17, -50);
    c.quadraticCurveTo(0, -56, 17, -50);
    c.stroke();

    c.restore();

    if (tier === 4) {
      drawTier4SpiritsFrontBack(c, t, spiritY, spiritScale);
    }

    c.restore();

    if (isHurt) {
      drawHurtOverlay(c, hurtTimer);
    }
  }

  /**
   * 繪製 Q 版勇者
   * @param {CanvasRenderingContext2D} c
   * @param {number} hx 角色中心 X
   * @param {number} hy 角色中心 Y
   * @param {number} cell 格子大小
   * @param {number} t 動畫時間（秒）
   * @param {number} heroScale 角色縮放倍率
   * @param {number} hurtTimer 受傷計時 (0~1)
   * @param {number} slashTimer 揮劍計時 (0~1)
   * @param {boolean} isWalking 是否移動中
   * @param {number|string} facing 方向：1/"right", -1/"left", "up", "down"
   * @param {number} swordTier 武器階級 1~4
   */
  function drawHero(c, hx, hy, cell, t, heroScale, hurtTimer, slashTimer, isWalking, facing, swordTier) {
    const tier = FORCE_TIER !== null ? FORCE_TIER : (swordTier || 1);
    const dir = normalizeDirection(facing);

    c.save();
    const s = (cell * heroScale * 0.88) / 118;
    c.translate(hx, hy + cell * heroScale * 0.32);

    const scaleX = dir === "left" ? -1 : 1;
    c.scale(scaleX * s, s);
    c.lineJoin = "round";
    c.lineCap = "round";

    if (dir === "down") {
      drawHeroDown(c, tier, t, hurtTimer, slashTimer, isWalking);
    } else if (dir === "up") {
      drawHeroUp(c, tier, t, hurtTimer, slashTimer, isWalking);
    } else {
      drawHeroHorizontal(c, tier, t, hurtTimer, slashTimer, isWalking);
    }

    c.restore();
  }

  global.HeroCharacter = {
    draw: drawHero,
    drawSwordPreview: drawSwordPreview,
    setTier: function (tier) {
      FORCE_TIER = tier;
    }
  };
})(window);