// hero.js - 專屬 Q 版女性角色模組（支援 4 方向與 4 階匕首武器 Lv.1~Lv.4）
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

  // 橫向：露小腿＋棕色低跟繫帶短靴（總高 21）
  function drawBootHorizontal(c, angle, isFront) {
    const OL = "#0f172a";
    c.save();
    c.rotate(angle);

    const skinLeg = c.createLinearGradient(0, 0, 0, 6);
    skinLeg.addColorStop(0, "#f7cfa6");
    skinLeg.addColorStop(1, "#e2aa7a");
    c.fillStyle = skinLeg;
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.rect(-3.6, 0, 7.2, 6.5);
    c.fill();
    c.stroke();

    const bg = c.createLinearGradient(0, 4, 0, 21);
    bg.addColorStop(0, "#7c3f2c");
    bg.addColorStop(1, "#451a03");
    c.fillStyle = isFront ? bg : "#5c2b1c";
    c.strokeStyle = OL;
    c.lineWidth = 1.9;
    c.beginPath();
    c.moveTo(-4.5, 4.5);
    c.lineTo(4.5, 4.5);
    c.lineTo(5, 13.5);
    c.lineTo(9.5, 14.5);
    c.quadraticCurveTo(13.5, 15.5, 13, 18.8);
    c.lineTo(12, 21);
    c.lineTo(3, 21);
    c.lineTo(2, 19.2);
    c.lineTo(-1, 19.2);
    c.lineTo(-1.5, 21);
    c.lineTo(-5, 21);
    c.lineTo(-4.8, 15);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#1e293b";
    c.lineWidth = 1.25;
    c.beginPath();
    c.moveTo(1.5, 6); c.lineTo(4.2, 8.2);
    c.moveTo(1.5, 9); c.lineTo(4.5, 11.2);
    c.moveTo(1.5, 12); c.lineTo(4.8, 14);
    c.stroke();

    c.fillStyle = "#1e293b";
    c.beginPath();
    c.moveTo(-5, 18.6);
    c.lineTo(12.8, 18.6);
    c.lineTo(12, 21);
    c.lineTo(3, 21);
    c.lineTo(2, 19.2);
    c.lineTo(-1, 19.2);
    c.lineTo(-1.5, 21);
    c.lineTo(-5, 21);
    c.closePath();
    c.fill();
    c.stroke();

    c.restore();
  }

  // 正面(down) 與 背面(up) 專用修長雙腿與棕色繫帶短靴
  function drawBootFrontBack(c, phase, isBackView) {
    const OL = "#0f172a";
    c.save();
    const lift = Math.max(0, phase);
    const planted = Math.max(0, -phase);

    if (isBackView) {
      c.translate(0, -lift * 5.5 + planted * 0.8);
      const sc = 1 - lift * 0.06;
      c.scale(sc, 1 - lift * 0.05);
    } else {
      c.translate(0, -lift * 5.5 + planted * 1);
      const sc = 1 + lift * 0.06 - planted * 0.04;
      c.scale(sc, 1 - lift * 0.04);
    }

    const skinLeg = c.createLinearGradient(0, 0, 0, 6);
    skinLeg.addColorStop(0, "#f7cfa6");
    skinLeg.addColorStop(1, "#e2aa7a");
    c.fillStyle = skinLeg;
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.rect(-3.6, 0, 7.2, 6.5);
    c.fill();
    c.stroke();

    const bg = c.createLinearGradient(0, 4, 0, 21);
    bg.addColorStop(0, "#7c3f2c");
    bg.addColorStop(1, "#451a03");
    c.fillStyle = bg;
    c.strokeStyle = OL;
    c.lineWidth = 1.9;

    if (isBackView) {
      c.beginPath();
      c.roundRect(-4.6, 4.5, 9.2, 16.2, 2.5);
      c.fill();
      c.stroke();

      c.strokeStyle = "#271003";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(0, 5.5);
      c.lineTo(0, 17.5);
      c.stroke();

      c.fillStyle = "#1e293b";
      const soleTop = 17.5 - lift * 2.2;
      c.beginPath();
      c.roundRect(-4.8, soleTop, 9.6, 21 - soleTop, 1.8);
      c.fill();
      c.stroke();
    } else {
      c.beginPath();
      c.moveTo(-4.3, 4.5);
      c.lineTo(4.3, 4.5);
      c.lineTo(5.2, 14.5);
      c.quadraticCurveTo(6.6, 18.5, 5.2, 20.8);
      c.quadraticCurveTo(0, 21.8, -5.2, 20.8);
      c.quadraticCurveTo(-6.6, 18.5, -5.2, 14.5);
      c.closePath();
      c.fill();
      c.stroke();

      c.strokeStyle = "#1e293b";
      c.lineWidth = 1.25;
      for (const ly of [6, 9, 12]) {
        c.beginPath();
        c.moveTo(-2, ly); c.lineTo(2, ly + 2.4);
        c.moveTo(2, ly);  c.lineTo(-2, ly + 2.4);
        c.stroke();
      }

      c.fillStyle = "#1e293b";
      c.beginPath();
      c.moveTo(-5.5, 18.5);
      c.quadraticCurveTo(0, 19.8, 5.5, 18.5);
      c.lineTo(5.2, 21);
      c.quadraticCurveTo(0, 22, -5.2, 21);
      c.closePath();
      c.fill();
      c.stroke();
    }

    c.restore();
  }

  // 露肩白色荷葉邊泡泡袖 + 纖細裸臂 + 多層金色手環 + 手掌
  function drawBareArmWithPuff(c, shoulderX, shoulderY, handX, handY, isWeaponArm, swordRot, tier, t, crestAlpha, handBehindArm) {
    const OL = "#0f172a";
    const skinGrad = c.createLinearGradient(0, 0, 0, 24);
    skinGrad.addColorStop(0, "#ffe4cc");
    skinGrad.addColorStop(1, "#f2b890");

    c.save();
    c.translate(shoulderX, shoulderY);

    if (isWeaponArm && swordRot !== null && handBehindArm) {
      c.save();
      c.translate(handX, handY);
      c.rotate(swordRot);
      drawWeaponCore(c, tier, t);
      c.restore();
    }

    c.strokeStyle = OL;
    c.lineWidth = 7.4;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(handX * 0.55, handY * 0.55, handX, handY);
    c.stroke();
    c.strokeStyle = "#f7cfa6";
    c.lineWidth = 4.5;
    c.stroke();

    const sx = handX * 0.25;
    const sy = handY * 0.25;
    c.save();
    c.translate(sx, sy);
    c.rotate(Math.atan2(handY, handX) - Math.PI / 2);

    const puffG = c.createLinearGradient(-7, 0, 7, 10);
    puffG.addColorStop(0, "#ffffff");
    puffG.addColorStop(1, "#cbd5e1");
    c.fillStyle = puffG;
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.moveTo(-4.5, -2);
    c.quadraticCurveTo(-9, 5, -7, 10);
    c.quadraticCurveTo(-3.5, 12, -2, 9.5);
    c.quadraticCurveTo(0, 12.5, 2, 9.5);
    c.quadraticCurveTo(3.5, 12, 7, 10);
    c.quadraticCurveTo(9, 5, 4.5, -2);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#64748b";
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(-2.5, 1); c.lineTo(-3, 9);
    c.moveTo(2.5, 1);  c.lineTo(3, 9);
    c.stroke();

    c.fillStyle = "#1e293b";
    c.beginPath();
    c.roundRect(-5, -3.5, 10, 2.8, 1);
    c.fill();
    c.stroke();
    c.restore();

    const bx = handX * 0.78;
    const by = handY * 0.78;
    const ang = Math.atan2(handY, handX);
    c.save();
    c.translate(bx, by);
    c.rotate(ang + Math.PI / 2);
    for (const oy of [-3, 0, 3]) {
      c.strokeStyle = OL;
      c.lineWidth = 2.6;
      c.beginPath();
      c.ellipse(0, oy, 5, 1.8, 0, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.4;
      c.stroke();
    }
    c.restore();

    if (isWeaponArm && swordRot !== null && !handBehindArm) {
      c.save();
      c.translate(handX, handY);
      c.rotate(swordRot);
      drawWeaponCore(c, tier, t);
      c.restore();
    }

    c.fillStyle = skinGrad;
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.arc(handX, handY, 4.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    if (crestAlpha > 0) {
      c.save();
      c.globalAlpha = crestAlpha;
      c.shadowColor = "#fde047";
      c.shadowBlur = 8;
      c.strokeStyle = "#fde047";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(handX - 2, handY - 1); c.lineTo(handX, handY + 1.5); c.lineTo(handX + 2, handY - 1);
      c.moveTo(handX, handY - 2.5); c.lineTo(handX, handY + 2);
      c.stroke();
      c.restore();
    }

    c.restore();
  }

  // 純匕首繪製核心（Lv.1~Lv.4 精巧匕首，同時用於角色手持與武器庫縮圖預覽）
  function drawWeaponCore(c, tier, t) {
    const OL = "#0f172a";

    if (tier === 1) {
      // 【Lv.1 蒼鋼短匕】
      c.fillStyle = "#1e293b";
      c.strokeStyle = OL;
      c.lineWidth = 1.7;
      c.beginPath();
      c.roundRect(-2.4, -3, 4.8, 13, 1.5);
      c.fill();
      c.stroke();

      // 握柄尾端銀球
      c.fillStyle = "#cbd5e1";
      c.beginPath();
      c.arc(0, 12, 3, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // 匕首雙刃
      c.save();
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 6;
      const g1 = c.createLinearGradient(-5, -38, 5, -5);
      g1.addColorStop(0, "#ffffff");
      g1.addColorStop(0.55, "#bae6fd");
      g1.addColorStop(1, "#0284c7");
      c.fillStyle = g1;
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-4.4, -5);
      c.lineTo(-3.4, -25);
      c.lineTo(0, -38);
      c.lineTo(3.4, -25);
      c.lineTo(4.4, -5);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      // 中脊高光線
      c.strokeStyle = "#ffffff";
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(0, -8);
      c.lineTo(0, -34);
      c.stroke();

      // 輕巧弧形護手
      c.fillStyle = "#e2e8f0";
      c.strokeStyle = OL;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-9, -4.5);
      c.quadraticCurveTo(0, -8, 9, -4.5);
      c.lineTo(7, -1.5);
      c.quadraticCurveTo(0, -3.5, -7, -1.5);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.beginPath();
      c.arc(0, -4.2, 2, 0, Math.PI * 2);
      c.fill();
    } else if (tier === 2) {
      // 【Lv.2 紅蓮炎牙匕】
      const sway = Math.sin(t * 7) * 2.2;
      c.strokeStyle = "#ef4444";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(0, 14);
      c.quadraticCurveTo(-3 + sway, 18, -1.5 + sway * 1.3, 23);
      c.stroke();

      c.fillStyle = "#450a0a";
      c.strokeStyle = OL;
      c.lineWidth = 1.7;
      c.beginPath();
      c.roundRect(-2.5, -3, 5, 13.5, 1.5);
      c.fill();
      c.stroke();

      c.fillStyle = "#fbbf24";
      c.beginPath();
      c.moveTo(0, 15);
      c.lineTo(-3.5, 10.5);
      c.lineTo(3.5, 10.5);
      c.closePath();
      c.fill();
      c.stroke();

      // 炎牙鋸齒短刃
      c.save();
      c.shadowColor = "#f97316";
      c.shadowBlur = 9;
      const g2 = c.createLinearGradient(0, -5, 0, -44);
      g2.addColorStop(0, "#7f1d1d");
      g2.addColorStop(0.45, "#ea580c");
      g2.addColorStop(0.85, "#facc15");
      g2.addColorStop(1, "#ffffff");
      c.fillStyle = g2;
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-5.2, -5);
      c.lineTo(-7.2, -16);
      c.lineTo(-4.4, -19);
      c.lineTo(-6.2, -30);
      c.lineTo(-3.5, -33);
      c.lineTo(0, -44);
      c.lineTo(3.5, -33);
      c.lineTo(6.2, -30);
      c.lineTo(4.4, -19);
      c.lineTo(7.2, -16);
      c.lineTo(5.2, -5);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      c.fillStyle = "#fef08a";
      c.beginPath();
      c.moveTo(-2, -10);
      c.lineTo(0, -37);
      c.lineTo(2, -10);
      c.closePath();
      c.fill();

      // 金色飛翼護手
      c.fillStyle = "#fbbf24";
      c.strokeStyle = OL;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-11, -1.5);
      c.quadraticCurveTo(-5.5, -9, 0, -5.5);
      c.quadraticCurveTo(5.5, -9, 11, -1.5);
      c.lineTo(7.5, -7);
      c.quadraticCurveTo(0, -9.5, -7.5, -7);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = "#ef4444";
      c.beginPath();
      c.arc(0, -4.8, 2.2, 0, Math.PI * 2);
      c.fill();

      const p1 = Math.sin(t * 6) * 2;
      c.fillStyle = "#fde047";
      c.beginPath();
      c.arc(-8, -24 + p1, 1.8, 0, Math.PI * 2);
      c.arc(8.5, -34 - p1, 1.6, 0, Math.PI * 2);
      c.fill();
    } else if (tier === 3) {
      // 【Lv.3 星月魔導匕】
      c.fillStyle = "#312e81";
      c.strokeStyle = OL;
      c.lineWidth = 1.7;
      c.beginPath();
      c.roundRect(-2.5, -3, 5, 13.5, 1.5);
      c.fill();
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.strokeStyle = "#fbbf24";
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(0, 15.5);
      c.lineTo(-3.5, 11);
      c.lineTo(0, 8.5);
      c.lineTo(3.5, 11);
      c.closePath();
      c.fill();
      c.stroke();

      // 魔導紫藍刃身
      c.save();
      c.shadowColor = "#e879f9";
      c.shadowBlur = 10;
      const g3 = c.createLinearGradient(0, -6, 0, -49);
      g3.addColorStop(0, "#312e81");
      g3.addColorStop(0.38, "#c026d3");
      g3.addColorStop(0.75, "#38bdf8");
      g3.addColorStop(1, "#ffffff");
      c.fillStyle = g3;
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-5.8, -6);
      c.lineTo(-7.2, -19);
      c.lineTo(-4.5, -22);
      c.lineTo(-5, -36);
      c.lineTo(0, -49);
      c.lineTo(5, -36);
      c.lineTo(4.5, -22);
      c.lineTo(7.2, -19);
      c.lineTo(5.8, -6);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();

      c.strokeStyle = "#ffffff";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(0, -10);
      c.lineTo(0, -43);
      c.stroke();

      // 弦月金護手
      c.fillStyle = "#fde047";
      c.strokeStyle = OL;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-12.5, -10);
      c.quadraticCurveTo(-6, -4, 0, -6);
      c.quadraticCurveTo(6, -4, 12.5, -10);
      c.quadraticCurveTo(8, -1.5, 0, -2.5);
      c.quadraticCurveTo(-8, -1.5, -12.5, -10);
      c.closePath();
      c.fill();
      c.stroke();

      c.fillStyle = "#38bdf8";
      c.strokeStyle = "#ffffff";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(0, -5, 2.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      const p3 = Math.sin(t * 5) * 2;
      c.fillStyle = "#e879f9";
      drawStar4(c, -10, -26 + p3, 4.2, 1.5);
      c.fillStyle = "#38bdf8";
      drawStar4(c, 10, -37 - p3, 4.2, 1.5);
    } else {
      // 【Lv.4 終焉極光・神翼聖匕】
      c.save();
      c.translate(0, -6);
      c.rotate(t * 2.5);
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.5;
      c.setLineDash([4, 2.5]);
      c.beginPath();
      c.arc(0, 0, 10.5, 0, Math.PI * 2);
      c.stroke();
      c.restore();

      c.fillStyle = "#881337";
      c.strokeStyle = OL;
      c.lineWidth = 1.7;
      c.beginPath();
      c.roundRect(-2.6, -3, 5.2, 14, 1.5);
      c.fill();
      c.stroke();

      c.fillStyle = "#e879f9";
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(0, 16);
      c.lineTo(-4, 11);
      c.lineTo(0, 8);
      c.lineTo(4, 11);
      c.closePath();
      c.fill();
      c.stroke();

      // 極光彩虹聖匕刃
      c.save();
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 12;
      const g4 = c.createLinearGradient(0, -6, 0, -54);
      g4.addColorStop(0, "#f43f5e");
      g4.addColorStop(0.28, "#f59e0b");
      g4.addColorStop(0.56, "#10b981");
      g4.addColorStop(0.82, "#38bdf8");
      g4.addColorStop(1, "#ffffff");
      c.fillStyle = g4;
      c.strokeStyle = OL;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-4.8, -6);
      c.lineTo(-3.8, -40);
      c.lineTo(0, -54);
      c.lineTo(3.8, -40);
      c.lineTo(4.8, -6);
      c.closePath();
      c.fill();
      c.stroke();

      // 兩側黃金小側翼刃
      c.fillStyle = "#fde047";
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 4.5, -7);
        c.lineTo(s * 8.5, -19);
        c.lineTo(s * 4, -23);
        c.closePath();
        c.fill();
        c.stroke();
      }

      c.strokeStyle = "#ffffff";
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(0, -10);
      c.lineTo(0, -48);
      c.stroke();
      c.restore();

      // 緋紅金雙翼護手
      c.fillStyle = "#f43f5e";
      c.strokeStyle = "#fde047";
      c.lineWidth = 1.5;
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(s * 1.5, -4);
        c.quadraticCurveTo(s * 9, -15, s * 15, -10);
        c.quadraticCurveTo(s * 11, -4, s * 2, -2);
        c.closePath();
        c.fill();
        c.stroke();
      }

      c.fillStyle = "#ffffff";
      c.strokeStyle = "#e879f9";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(0, -10);
      c.lineTo(3.4, -5.5);
      c.lineTo(0, -1);
      c.lineTo(-3.4, -5.5);
      c.closePath();
      c.fill();
      c.stroke();

      const p4 = Math.sin(t * 6) * 2;
      c.fillStyle = "#fde047";
      drawStar4(c, -11, -28 + p4, 4.6, 1.6);
      c.fillStyle = "#38bdf8";
      drawStar4(c, 11, -40 - p4, 4.6, 1.6);
    }
  }

  function drawWeapon(c, tier, t) {
    c.save();
    c.translate(22, 12);
    c.rotate((50 * Math.PI) / 180);
    drawWeaponCore(c, tier, t);
    c.restore();
  }

  // 武器庫縮圖預覽（配合匕首長度置中放大）
  function drawSwordPreview(c, tier, width, height, t) {
    c.save();
    c.clearRect(0, 0, width, height);
    c.translate(width / 2, height / 2);
    c.rotate((36 * Math.PI) / 180);
    const scale = Math.min(width, height) / 88;
    c.scale(scale, scale);
    c.translate(0, 16);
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

  // 配合匕首的敏捷近距斬擊光弧
  function drawSlashVFX(c, tier, p, dir) {
    if (p < 0.22 || p > 0.88) return;
    const localP = (p - 0.22) / 0.66;
    const alpha = localP < 0.25 ? localP / 0.25 : 1 - (localP - 0.25) / 0.75;
    const scale = 0.85 + localP * 0.3;

    if (dir === "down") {
      drawSlashArcShape(c, tier, alpha, scale * 0.6, 0, -24, Math.PI / 2);
    } else if (dir === "up") {
      drawSlashArcShape(c, tier, alpha, scale * 0.58, 0, -58, -Math.PI / 2);
    } else {
      drawSlashArcShape(c, tier, alpha, scale * 0.66, 8, -46, 0);
    }
  }

  function drawHurtOverlay(c, hurtTimer) {
    const flashAlpha = Math.sin((1 - hurtTimer) * Math.PI * 6) > 0 ? 0.42 : 0;
    if (flashAlpha > 0) {
      c.fillStyle = `rgba(239, 68, 68, ${flashAlpha})`;
      c.beginPath();
      c.arc(0, -56, 42, 0, Math.PI * 2);
      c.fill();
    }
    if (hurtTimer > 0.35) {
      const spScale = 0.7 + (1 - hurtTimer) * 0.9;
      c.save();
      c.translate(10, -46);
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
    const ag = c.createLinearGradient(0, 0, 0, -126);
    ag.addColorStop(0, "rgba(244, 63, 94, 0.65)");
    ag.addColorStop(0.5, "rgba(56, 189, 248, 0.45)");
    ag.addColorStop(1, "rgba(253, 224, 71, 0)");
    c.fillStyle = ag;
    c.beginPath();
    c.moveTo(-40, 2);
    c.quadraticCurveTo(-50, -52, -26, -108);
    c.quadraticCurveTo(-11, -84, 0, -128);
    c.quadraticCurveTo(15, -86, 30, -110);
    c.quadraticCurveTo(50, -52, 40, 2);
    c.closePath();
    c.fill();
    c.restore();
  }

  // Lv.4 浮游極光靈匕
  function drawSpiritDagger(c, sg) {
    c.fillStyle = sg;
    c.strokeStyle = "#ffffff";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(-2.5, 4);
    c.lineTo(-2.2, -11);
    c.lineTo(0, -19);
    c.lineTo(2.2, -11);
    c.lineTo(2.5, 4);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#fde047";
    c.beginPath();
    c.roundRect(-4.5, 3, 9, 2.5, 1);
    c.fill();
  }

  function drawTier4SpiritsFrontBack(c, t, spiritY, spiritScale) {
    const hoverY = Math.sin(t * 4) * 5;
    c.save();
    c.translate(0, spiritY + hoverY);
    c.shadowColor = "#38bdf8";
    c.shadowBlur = 8;

    const sg = c.createLinearGradient(0, -20, 0, 8);
    sg.addColorStop(0, "#ffffff");
    sg.addColorStop(0.5, "#38bdf8");
    sg.addColorStop(1, "#f43f5e");

    for (const [bx, by, br] of [[-36, -78, -0.35], [36, -78, 0.35]]) {
      c.save();
      c.translate(bx, by);
      c.rotate(br);
      c.scale(spiritScale, spiritScale);
      drawSpiritDagger(c, sg);
      c.restore();
    }
    c.restore();
  }

  // ==================== 左／右 橫向繪製 ====================
  function drawHeroHorizontal(c, tier, t, hurtTimer, slashTimer, isWalking) {
    const OL = "#0f172a";

    let bodyX = 0;
    let bodyY = 0;
    let bodyRot = 0;
    let scaleY = 1;
    let headRot = 0;
    let legFrontRot = 0;
    let legBackRot = 0;
    let swordArmRot = 0;
    let leftArmRot = 0;
    let skirtSway = 0;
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
      bodyRot = -bump * 0.24;
      headRot = -bump * 0.2;
      swordArmRot = bump * 0.48;
      leftArmRot = -bump * 0.65;
      legFrontRot = -bump * 0.3;
      legBackRot = bump * 0.25;
      skirtSway = -bump * 3;
    } else if (slashTimer > 0) {
      attackProg = Math.max(0, Math.min(1, 1 - slashTimer));
      if (attackProg < 0.24) {
        const k = attackProg / 0.24;
        bodyX = -10 * k;
        bodyY = 4 * k;
        bodyRot = -0.15 * k;
        scaleY = 1 - 0.05 * k;
        headRot = -0.08 * k;
        swordArmRot = -2.1 * k;
        leftArmRot = -0.3 * k;
        legFrontRot = 0.2 * k;
        legBackRot = -0.18 * k;
        skirtSway = -3 * k;
        spiritX = -12 * k;
        spiritY = -8 * k;
        spiritRot = -0.3 * k;
        crestAlpha = Math.max(crestAlpha, k);
      } else if (attackProg < 0.5) {
        const k = (attackProg - 0.24) / 0.26;
        bodyX = -10 + 36 * k;
        bodyY = 4 - 7 * k;
        bodyRot = -0.15 + 0.32 * k;
        scaleY = 0.95 + 0.08 * k;
        headRot = -0.08 + 0.16 * k;
        swordArmRot = -2.1 + 3.1 * k;
        leftArmRot = -0.3 + 0.68 * k;
        legFrontRot = 0.2 - 0.55 * k;
        legBackRot = -0.18 + 0.55 * k;
        skirtSway = -3 + 7 * k;
        spiritX = -12 + 72 * k;
        spiritY = -8 + 30 * k;
        spiritRot = -0.3 + 1.15 * k;
        crestAlpha = 1;
      } else {
        const k = (attackProg - 0.5) / 0.5;
        bodyX = 26 * (1 - k);
        bodyY = -3 * (1 - k);
        bodyRot = 0.17 * (1 - k);
        scaleY = 1.03 - 0.03 * k;
        headRot = 0.08 * (1 - k);
        swordArmRot = 1.0 * (1 - k);
        leftArmRot = 0.38 * (1 - k);
        legFrontRot = -0.35 * (1 - k);
        legBackRot = 0.37 * (1 - k);
        skirtSway = 4 * (1 - k);
        spiritX = 60 * (1 - k);
        spiritY = 22 * (1 - k);
        spiritRot = 0.85 * (1 - k);
        crestAlpha = Math.max(crestAlpha, 1 - k);
      }
    } else if (isWalking) {
      const wp = t * 14;
      const swing = Math.sin(wp);
      bodyY = 1.5 - Math.abs(swing) * 4.5;
      bodyRot = 0.075;
      legFrontRot = swing * 0.4;
      legBackRot = -swing * 0.4;
      swordArmRot = -swing * 0.18;
      leftArmRot = swing * 0.28;
      headRot = Math.cos(wp * 2) * 0.025;
      skirtSway = swing * 2.5;
    } else {
      const breathe = Math.sin(t * 3.5);
      bodyY = (breathe + 1) * 1.15;
      scaleY = 1 - (breathe + 1) * 0.01;
      headRot = breathe * 0.022;
      swordArmRot = breathe * 0.055;
      leftArmRot = -breathe * 0.065;
    }

    c.save();
    c.translate(bodyX, bodyY);
    c.rotate(bodyRot);
    c.scale(1, scaleY);

    if (tier === 4) {
      drawTier4Aura(c, t);

      const hoverY = Math.sin(t * 4) * 5;
      c.save();
      c.translate(spiritX, spiritY + hoverY);
      c.rotate(spiritRot);
      c.shadowColor = "#38bdf8";
      c.shadowBlur = 8;

      const sg = c.createLinearGradient(0, -20, 0, 8);
      sg.addColorStop(0, "#ffffff");
      sg.addColorStop(0.5, "#38bdf8");
      sg.addColorStop(1, "#f43f5e");

      for (const [bx, by, br] of [[-42, -78, 0.49], [-25, -98, 0.63]]) {
        c.save();
        c.translate(bx, by);
        c.rotate(br);
        drawSpiritDagger(c, sg);
        c.restore();
      }
      c.restore();
    }

    // 1. 腰後短匕首鞘（小巧俐落）
    c.save();
    c.translate(-12, -33);
    c.rotate((-24 * Math.PI) / 180);
    c.fillStyle = "#334155";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.roundRect(-14, -2.5, 24, 5, 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#fbbf24";
    c.beginPath();
    c.roundRect(-14, -2.5, 5, 5, 1.5);
    c.fill();
    c.stroke();
    c.restore();

    // 2. 左手（遠側手臂）
    c.save();
    c.translate(12, -51);
    c.rotate(leftArmRot);
    drawBareArmWithPuff(c, 0, 0, 12, 16, false, null, tier, t, crestAlpha, false);
    c.restore();

    // 3. 加長雙腿與棕色低跟短靴
    c.save();
    c.translate(6, -21);
    drawBootHorizontal(c, legBackRot, false);
    c.restore();

    c.save();
    c.translate(-6, -21);
    drawBootHorizontal(c, legFrontRot, true);
    c.restore();

    // 4. 奶油白荷葉邊襯裙下擺
    c.fillStyle = "#fef3c7";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-19 + skirtSway * 0.5, -16);
    for (let x = -19; x <= 19; x += 4.75) {
      c.quadraticCurveTo(x + 2.38 + skirtSway * 0.5, -10.5, x + 4.75 + skirtSway * 0.5, -15.5);
    }
    c.lineTo(18, -20);
    c.lineTo(-18, -20);
    c.closePath();
    c.fill();
    c.stroke();

    // 5. 橘棕色開衩長裙
    const skirtG = c.createLinearGradient(0, -38, 0, -14);
    skirtG.addColorStop(0, "#ea580c");
    skirtG.addColorStop(0.55, "#c2410c");
    skirtG.addColorStop(1, "#9a3412");
    c.fillStyle = skirtG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-10, -38);
    c.lineTo(10, -38);
    c.quadraticCurveTo(17, -26, 21 + skirtSway * 0.5, -15);
    c.quadraticCurveTo(0, -12.5, -20 + skirtSway * 0.5, -15);
    c.quadraticCurveTo(-17, -26, -10, -38);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#fef3c7";
    c.strokeStyle = OL;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(7, -23);
    c.lineTo(14 + skirtSway * 0.4, -14.8);
    c.lineTo(6.5, -14.2);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = OL;
    c.lineWidth = 1.3;
    for (let sy = -35; sy <= -25; sy += 4.5) {
      const sx = 5.5 + (sy + 38) * 0.16;
      c.beginPath();
      c.moveTo(sx - 1.8, sy); c.lineTo(sx + 1.8, sy + 2.8);
      c.moveTo(sx + 1.8, sy); c.lineTo(sx - 1.8, sy + 2.8);
      c.stroke();
    }

    c.strokeStyle = "#7c2d12";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-7, -34); c.lineTo(-12 + skirtSway * 0.3, -15);
    c.moveTo(-1, -34); c.lineTo(-2 + skirtSway * 0.3, -14);
    c.stroke();

    // 6. 裸露肩膀與短頸部
    const skinG = c.createLinearGradient(0, -64, 0, -48);
    skinG.addColorStop(0, "#ffe4cc");
    skinG.addColorStop(1, "#f2b890");
    c.fillStyle = skinG;
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-12, -50);
    c.quadraticCurveTo(-11, -56, -4.2, -57);
    c.lineTo(-4.2, -66);
    c.lineTo(4.2, -66);
    c.lineTo(4.2, -57);
    c.quadraticCurveTo(11, -56, 12, -50);
    c.lineTo(10, -45);
    c.lineTo(-10, -45);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = OL;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-4.2, -58.5);
    c.quadraticCurveTo(1, -56.5, 4.2, -58.5);
    c.stroke();
    c.beginPath();
    c.moveTo(2, -56.8);
    c.lineTo(2, -54.2);
    c.stroke();

    // 7. 酒紅色馬甲束腰緊身衣
    const corsetG = c.createLinearGradient(0, -53, 0, -34);
    corsetG.addColorStop(0, "#be123c");
    corsetG.addColorStop(0.55, "#881337");
    corsetG.addColorStop(1, "#4c0519");
    c.fillStyle = corsetG;
    c.strokeStyle = "#334155";
    c.lineWidth = 2.3;
    c.beginPath();
    c.moveTo(-11, -51);
    c.quadraticCurveTo(0, -53, 11, -50.5);
    c.lineTo(9.5, -38);
    c.lineTo(11.5, -33.5);
    c.lineTo(2, -35.5);
    c.lineTo(-11, -33.5);
    c.lineTo(-9, -38);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = OL;
    c.lineWidth = 1.2;
    c.stroke();

    c.fillStyle = "#1e293b";
    c.fillRect(3.2, -49.5, 4.2, 14);
    c.strokeStyle = "#e2e8f0";
    c.lineWidth = 1.2;
    for (let cy = -48.5; cy <= -38; cy += 3.5) {
      c.beginPath();
      c.moveTo(3.6, cy); c.lineTo(7, cy + 2.4);
      c.moveTo(7, cy);   c.lineTo(3.6, cy + 2.4);
      c.stroke();
    }

    // 8. 頭部
    c.save();
    c.translate(0, -55.5);
    c.rotate(headRot);

    const hairWave = Math.sin(t * 6 + (isWalking ? 1.5 : 0)) * 4
      + (slashTimer > 0 ? -Math.sin(attackProg * Math.PI) * 8 : 0);

    const backHairG = c.createLinearGradient(-15, -30, -46, 8);
    backHairG.addColorStop(0, "#64748b");
    backHairG.addColorStop(0.5, "#3b5278");
    backHairG.addColorStop(1, "#1e293b");
    c.fillStyle = backHairG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-14, -20);
    c.bezierCurveTo(-28, -22 + hairWave * 0.3, -44, -9 + hairWave * 0.7, -46, 9 + hairWave);
    c.quadraticCurveTo(-36, 13 + hairWave * 0.8, -31, 4 + hairWave * 0.5);
    c.quadraticCurveTo(-27, -5 + hairWave * 0.3, -15, -11);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#94a3b8";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-22, -15); c.quadraticCurveTo(-34, -3 + hairWave * 0.5, -40, 7 + hairWave * 0.8);
    c.stroke();

    c.fillStyle = "#334155";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-16, -20);
    c.quadraticCurveTo(-28, -27, -28, -18);
    c.quadraticCurveTo(-23, -14, -15, -17);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-16, -17);
    c.quadraticCurveTo(-27, -13, -26, -5);
    c.quadraticCurveTo(-19, -6, -15, -15);
    c.closePath();
    c.fill();
    c.stroke();

    const hairG = c.createLinearGradient(0, -54, 0, 8);
    hairG.addColorStop(0, "#64748b");
    hairG.addColorStop(0.45, "#3b5278");
    hairG.addColorStop(1, "#1e293b");
    c.fillStyle = hairG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -53);
    c.bezierCurveTo(-18, -53, -24, -37, -21, -15);
    c.lineTo(18, -15);
    c.bezierCurveTo(22, -35, 18, -53, 0, -53);
    c.closePath();
    c.fill();
    c.stroke();

    const faceG = c.createLinearGradient(0, -44, 0, -5);
    faceG.addColorStop(0, "#ffe4cc");
    faceG.addColorStop(1, "#f2b890");
    c.fillStyle = faceG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-15, -32);
    c.bezierCurveTo(-16, -15, -7.5, -5.5, 4, -5.5);
    c.bezierCurveTo(15.5, -5.5, 20.5, -15, 19.5, -32);
    c.bezierCurveTo(18.5, -45, -14, -45, -15, -32);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#f7cfa6";
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.ellipse(-15.5, -17, 3.2, 4.2, -0.1, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    if (isHurt) {
      c.strokeStyle = OL; c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(-7, -24); c.lineTo(0, -20.5); c.lineTo(-7, -17);
      c.moveTo(16.5, -24); c.lineTo(9.5, -20.5); c.lineTo(16.5, -17);
      c.stroke();
      c.fillStyle = "#38bdf8"; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-11, -15); c.quadraticCurveTo(-14, -10.5, -11, -9); c.quadraticCurveTo(-8, -10.5, -11, -15); c.fill(); c.stroke();
      c.strokeStyle = "#9d174d"; c.lineWidth = 1.9;
      c.beginPath(); c.moveTo(1, -10); c.quadraticCurveTo(3.5, -12.5, 6, -10); c.quadraticCurveTo(8.5, -7.5, 11, -10); c.stroke();
    } else {
      c.fillStyle = "rgba(244, 114, 182, 0.32)";
      c.beginPath();
      c.ellipse(-4.5, -13.5, 3.6, 1.8, 0, 0, Math.PI * 2);
      c.ellipse(15, -13.5, 3.2, 1.7, 0, 0, Math.PI * 2);
      c.fill();

      const isBlinking = (t % 4) > 3.84 && slashTimer <= 0;
      c.save();
      c.translate(0, -20);
      c.scale(1, isBlinking ? 0.1 : 1);

      const eyeG = c.createLinearGradient(0, -4, 0, 4);
      eyeG.addColorStop(0, "#1e3a8a");
      eyeG.addColorStop(1, "#60a5fa");

      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(-1, 0, 4.3, 3.8, 0.12, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = OL; c.lineWidth = 1.4; c.stroke();
      c.fillStyle = eyeG;
      c.beginPath(); c.ellipse(-0.6, 0.2, 2.8, 3.3, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#0f172a";
      c.beginPath(); c.arc(-0.5, 0.3, 1.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath(); c.arc(-1.6, -1.2, 1.2, 0, Math.PI * 2); c.fill();

      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(13.5, 0, 3.6, 3.6, -0.12, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = OL; c.lineWidth = 1.4; c.stroke();
      c.fillStyle = eyeG;
      c.beginPath(); c.ellipse(13.7, 0.2, 2.4, 3.1, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#0f172a";
      c.beginPath(); c.arc(13.8, 0.3, 1.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath(); c.arc(12.7, -1.2, 1.1, 0, Math.PI * 2); c.fill();

      c.strokeStyle = OL; c.lineWidth = 2.1;
      c.beginPath();
      c.moveTo(-6, -1.5); c.quadraticCurveTo(-1, -4.5, 4, -2.5);
      c.moveTo(9.5, -2.5); c.quadraticCurveTo(13.5, -4.4, 17.5, -2);
      c.stroke();
      c.restore();

      c.strokeStyle = OL; c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-5.5, -27); c.quadraticCurveTo(-1, -29.2, 3, -27);
      c.moveTo(10, -27);  c.quadraticCurveTo(13.5, -29.2, 17, -27);
      c.stroke();

      c.strokeStyle = "#c28664"; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(8, -15); c.lineTo(9, -13.2); c.stroke();

      c.strokeStyle = "#7c2d12"; c.lineWidth = 1.7;
      c.beginPath(); c.moveTo(3.5, -9.8); c.quadraticCurveTo(7.5, -7.8, 11.5, -9.8); c.stroke();
    }

    c.fillStyle = hairG;
    c.strokeStyle = OL;
    c.lineWidth = 2;

    c.beginPath();
    c.moveTo(0, -52);
    c.bezierCurveTo(-15, -52, -22, -37, -20, -16);
    c.bezierCurveTo(-19, -1, -11, 5, -2, 6);
    c.bezierCurveTo(-8.5, 0.5, -10.5, -10, -10.5, -23);
    c.quadraticCurveTo(-9.5, -37, 1, -42);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(1, -52);
    c.bezierCurveTo(16, -52, 22, -37, 21, -16);
    c.bezierCurveTo(20, -3, 16, 3, 10, 5);
    c.bezierCurveTo(14, 0, 15, -10, 15, -23);
    c.quadraticCurveTo(13, -37, 1, -42);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(0, -43);
    c.quadraticCurveTo(-8, -33, -5, -21);
    c.quadraticCurveTo(-2, -32, 2, -41);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "rgba(226, 232, 240, 0.55)";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-12.5, -43); c.quadraticCurveTo(-16.5, -25, -11.5, -5);
    c.moveTo(14.5, -42);  c.quadraticCurveTo(17.5, -25, 15.5, -5);
    c.moveTo(-10, -46);   c.quadraticCurveTo(-4, -50, 0, -48);
    c.stroke();

    c.restore();

    // 9. 持匕首右手
    c.save();
    c.translate(-10, -51);
    c.rotate(swordArmRot);

    c.strokeStyle = OL;
    c.lineWidth = 7.4;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(10, 10, 22, 12);
    c.stroke();
    c.strokeStyle = "#f7cfa6";
    c.lineWidth = 4.5;
    c.stroke();

    c.save();
    c.translate(5.5, 3);
    c.rotate(Math.atan2(12, 22) - Math.PI / 2);
    const puffG = c.createLinearGradient(-7, 0, 7, 10);
    puffG.addColorStop(0, "#ffffff");
    puffG.addColorStop(1, "#cbd5e1");
    c.fillStyle = puffG;
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.moveTo(-4.5, -2);
    c.quadraticCurveTo(-9, 5, -7, 10);
    c.quadraticCurveTo(-3.5, 12, -2, 9.5);
    c.quadraticCurveTo(0, 12.5, 2, 9.5);
    c.quadraticCurveTo(3.5, 12, 7, 10);
    c.quadraticCurveTo(9, 5, 4.5, -2);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = "#1e293b";
    c.beginPath();
    c.roundRect(-5, -3.5, 10, 2.8, 1);
    c.fill();
    c.stroke();
    c.restore();

    c.save();
    c.translate(17, 9.5);
    c.rotate(Math.atan2(12, 22) + Math.PI / 2);
    for (const oy of [-3, 0, 3]) {
      c.strokeStyle = OL; c.lineWidth = 2.6;
      c.beginPath(); c.ellipse(0, oy, 5, 1.8, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = "#fde047"; c.lineWidth = 1.4; c.stroke();
    }
    c.restore();

    drawWeapon(c, tier, t);

    c.fillStyle = skinG;
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.arc(22, 12, 4.2, 0, Math.PI * 2);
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
    const OL = "#0f172a";

    let bodyY = 0;
    let bodyRot = 0;
    let scaleY = 1;
    let headY = 0;
    let headRot = 0;
    let legRPhase = 0;
    let legLPhase = 0;
    let rHandX = -6;
    let rHandY = 20;
    let swordRot = -0.62;
    let lHandX = 6;
    let lHandY = 20;
    let skirtSway = 0;
    let spiritY = 0;
    let spiritScale = 1;
    let crestAlpha = tier === 4 ? 0.9 : 0;
    let attackProg = 0;
    const isHurt = hurtTimer > 0;
    const breathe = Math.sin(t * 3.5);

    if (isHurt) {
      const hp = Math.max(0, Math.min(1, 1 - hurtTimer));
      const bump = Math.sin(hp * Math.PI);
      bodyY = -bump * 10;
      scaleY = 1 - bump * 0.07;
      headY = bump * 2;
      rHandX = -11 - bump * 3;
      rHandY = 10 - bump * 4;
      swordRot = -1.1 - bump * 0.2;
      lHandX = 11 + bump * 3;
      lHandY = 10 - bump * 4;
    } else if (slashTimer > 0) {
      attackProg = Math.max(0, Math.min(1, 1 - slashTimer));
      if (attackProg < 0.24) {
        const k = attackProg / 0.24;
        bodyY = 4 * k;
        bodyRot = -0.08 * k;
        scaleY = 1 - 0.05 * k;
        headRot = -0.05 * k;
        rHandX = -6 - 7 * k;
        rHandY = 20 - 18 * k;
        swordRot = -0.62 - 0.65 * k;
        lHandX = 6 + 5 * k;
        lHandY = 20 - 5 * k;
        spiritY = -6 * k;
        crestAlpha = Math.max(crestAlpha, k);
      } else if (attackProg < 0.5) {
        const k = (attackProg - 0.24) / 0.26;
        bodyY = 4 + 3 * k;
        bodyRot = -0.08 + 0.16 * k;
        scaleY = 0.95 + 0.07 * k;
        headRot = -0.05 + 0.1 * k;
        rHandX = -13 + 46 * k;
        rHandY = 2 + Math.sin(k * Math.PI) * 18 + 3 * k;
        swordRot = -1.27 - 3.48 * k;
        lHandX = 11 - 2 * k;
        lHandY = 15 - 5 * k;
        skirtSway = 4 * k;
        spiritY = -6 + 22 * k;
        spiritScale = 1 + 0.14 * k;
        crestAlpha = 1;
      } else {
        const k = (attackProg - 0.5) / 0.5;
        bodyY = 7 * (1 - k);
        bodyRot = 0.08 * (1 - k);
        scaleY = 1.02 - 0.02 * k;
        headRot = 0.05 * (1 - k);
        rHandX = 33 - 39 * k;
        rHandY = 5 + 15 * k;
        swordRot = -4.75 + 4.13 * k;
        lHandX = 9 - 3 * k;
        lHandY = 10 + 10 * k;
        skirtSway = 4 * (1 - k);
        spiritY = 16 * (1 - k);
        spiritScale = 1.14 - 0.14 * k;
        crestAlpha = Math.max(crestAlpha, 1 - k);
      }
    } else if (isWalking) {
      const wp = t * 14;
      const swing = Math.sin(wp);
      bodyY = 1.5 - Math.abs(swing) * 4;
      bodyRot = swing * 0.04;
      legRPhase = swing;
      legLPhase = -swing;
      rHandX = -6;
      rHandY = 20 + swing * 4.5;
      swordRot = -0.62 - swing * 0.14;
      lHandX = 6;
      lHandY = 20 - swing * 4.5;
      headRot = Math.cos(wp * 2) * 0.02;
      skirtSway = swing * 2.5;
    } else {
      bodyY = (breathe + 1) * 1.1;
      scaleY = 1 - (breathe + 1) * 0.01;
      rHandY = 20 + breathe * 1.1;
      swordRot = -0.62 + breathe * 0.04;
      lHandY = 20 + breathe * 1.1;
      headRot = breathe * 0.02;
    }

    c.save();
    c.translate(0, bodyY);
    c.rotate(bodyRot);
    c.scale(1, scaleY);

    if (tier === 4) {
      drawTier4Aura(c, t);
      drawTier4SpiritsFrontBack(c, t, spiritY, spiritScale);
    }

    // 1. 背後飄逸鋼藍長馬尾與深色大蝴蝶結
    const hairWave = Math.sin(t * 5) * 3 + (isWalking ? Math.sin(t * 14) * 4 : 0);
    c.save();
    c.translate(0, headY);

    const backHairG = c.createLinearGradient(12, -74, 34, -36);
    backHairG.addColorStop(0, "#64748b");
    backHairG.addColorStop(0.5, "#3b5278");
    backHairG.addColorStop(1, "#1e293b");
    c.fillStyle = backHairG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(10, -72);
    c.bezierCurveTo(26, -72, 34 + hairWave * 0.5, -56, 36 + hairWave, -40);
    c.quadraticCurveTo(28 + hairWave * 0.6, -42, 23 + hairWave * 0.4, -37);
    c.quadraticCurveTo(18, -46, 12, -55);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#94a3b8";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(18, -64); c.quadraticCurveTo(28 + hairWave * 0.5, -56, 32 + hairWave * 0.8, -43);
    c.moveTo(16, -60); c.quadraticCurveTo(24 + hairWave * 0.4, -52, 26 + hairWave * 0.6, -41);
    c.stroke();

    c.fillStyle = "#334155";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(18, -73);
    c.quadraticCurveTo(28, -79, 29, -71);
    c.quadraticCurveTo(25, -67, 17, -70);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(18, -70);
    c.quadraticCurveTo(29, -68, 30, -61);
    c.quadraticCurveTo(23, -60, 17, -68);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();

    // 2. 加長雙腿與棕色繫帶短靴
    c.save();
    c.translate(-7.2, -21);
    drawBootFrontBack(c, legRPhase, false);
    c.restore();
    c.save();
    c.translate(7.2, -21);
    drawBootFrontBack(c, legLPhase, false);
    c.restore();

    // 3. 奶油白荷葉邊襯裙下擺
    c.fillStyle = "#fef3c7";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-21 + skirtSway * 0.5, -16);
    for (let x = -21; x <= 21; x += 5.25) {
      c.quadraticCurveTo(x + 2.6 + skirtSway * 0.5, -10.5, x + 5.25 + skirtSway * 0.5, -15.5);
    }
    c.lineTo(19, -20);
    c.lineTo(-19, -20);
    c.closePath();
    c.fill();
    c.stroke();

    // 4. 橘棕色側開衩長裙
    const skirtG = c.createLinearGradient(0, -38, 0, -14);
    skirtG.addColorStop(0, "#ea580c");
    skirtG.addColorStop(0.55, "#c2410c");
    skirtG.addColorStop(1, "#9a3412");
    c.fillStyle = skirtG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-10, -38);
    c.lineTo(10, -38);
    c.quadraticCurveTo(18.5, -26, 22 + skirtSway * 0.5, -15);
    c.quadraticCurveTo(0, -12.5, -22 + skirtSway * 0.5, -15);
    c.quadraticCurveTo(-18.5, -26, -10, -38);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#fef3c7";
    c.strokeStyle = OL;
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(12.5, -23.5);
    c.lineTo(19.5 + skirtSway * 0.4, -15);
    c.lineTo(12, -14.2);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#0f172a";
    c.lineWidth = 1.4;
    for (let sy = -35; sy <= -25; sy += 4.5) {
      const sx = 9.2 + (sy + 38) * 0.25;
      c.beginPath();
      c.moveTo(sx - 2, sy); c.lineTo(sx + 2, sy + 3);
      c.moveTo(sx + 2, sy); c.lineTo(sx - 2, sy + 3);
      c.stroke();
    }

    c.strokeStyle = "#7c2d12";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-7, -34); c.lineTo(-13.5 + skirtSway * 0.3, -15);
    c.moveTo(0, -34);  c.lineTo(-1 + skirtSway * 0.3, -14);
    c.stroke();

    // 5. 裸露肩膀與短頸部
    const skinG = c.createLinearGradient(0, -64, 0, -48);
    skinG.addColorStop(0, "#ffe4cc");
    skinG.addColorStop(1, "#f2b890");
    c.fillStyle = skinG;
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-14, -50);
    c.quadraticCurveTo(-13, -56, -4.5, -57);
    c.lineTo(-4.5, -66);
    c.lineTo(4.5, -66);
    c.lineTo(4.5, -57);
    c.quadraticCurveTo(13, -56, 14, -50);
    c.lineTo(11, -45);
    c.lineTo(-11, -45);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#0f172a";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-4.5, -58.5);
    c.quadraticCurveTo(0, -56.5, 4.5, -58.5);
    c.stroke();
    c.beginPath();
    c.moveTo(0, -56.8);
    c.lineTo(0, -54.2);
    c.stroke();

    // 6. 酒紅色馬甲束腰緊身衣
    const corsetG = c.createLinearGradient(0, -53, 0, -34);
    corsetG.addColorStop(0, "#be123c");
    corsetG.addColorStop(0.55, "#881337");
    corsetG.addColorStop(1, "#4c0519");
    c.fillStyle = corsetG;
    c.strokeStyle = "#334155";
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-12, -51);
    c.quadraticCurveTo(-6, -53, 0, -49.5);
    c.quadraticCurveTo(6, -53, 12, -51);
    c.lineTo(9.5, -38);
    c.lineTo(12, -33.5);
    c.lineTo(2, -35.5);
    c.lineTo(0, -33);
    c.lineTo(-2, -35.5);
    c.lineTo(-12, -33.5);
    c.lineTo(-9.5, -38);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = OL;
    c.lineWidth = 1.2;
    c.stroke();

    c.fillStyle = "#1e293b";
    c.fillRect(-2.6, -49.5, 5.2, 14.5);
    c.strokeStyle = "#e2e8f0";
    c.lineWidth = 1.3;
    for (let cy = -48.5; cy <= -38; cy += 3.5) {
      c.beginPath();
      c.moveTo(-2, cy); c.lineTo(2, cy + 2.5);
      c.moveTo(2, cy);  c.lineTo(-2, cy + 2.5);
      c.stroke();
    }
    c.strokeStyle = "#f8fafc";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-3, -49); c.quadraticCurveTo(0, -50.5, 3, -49);
    c.moveTo(-1.5, -49); c.lineTo(-3, -45.5);
    c.moveTo(1.5, -49);  c.lineTo(3, -45.5);
    c.stroke();

    // 7. 雙手（右手持匕首）
    drawBareArmWithPuff(c, 13.5, -51, lHandX, lHandY, false, null, tier, t, crestAlpha, false);
    drawBareArmWithPuff(c, -13.5, -51, rHandX, rHandY, true, swordRot, tier, t, 0, false);

    // 8. 頭部
    c.save();
    c.translate(0, -55.5 + headY);
    c.rotate(headRot);

    c.fillStyle = "#f7cfa6";
    c.strokeStyle = OL;
    c.lineWidth = 1.7;
    c.beginPath();
    c.ellipse(-16, -17, 3, 4, -0.1, 0, Math.PI * 2);
    c.ellipse(16, -17, 3, 4, 0.1, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    const faceG = c.createLinearGradient(0, -44, 0, -5.5);
    faceG.addColorStop(0, "#ffe4cc");
    faceG.addColorStop(1, "#f2b890");
    c.fillStyle = faceG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-16.5, -32);
    c.bezierCurveTo(-17.5, -15, -9, -5.5, 0, -5.5);
    c.bezierCurveTo(9, -5.5, 17.5, -15, 16.5, -32);
    c.bezierCurveTo(15.5, -45, -15.5, -45, -16.5, -32);
    c.closePath();
    c.fill();
    c.stroke();

    if (isHurt) {
      c.strokeStyle = OL; c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(-11.5, -24); c.lineTo(-4.5, -20.5); c.lineTo(-11.5, -17);
      c.moveTo(11.5, -24);  c.lineTo(4.5, -20.5);  c.lineTo(11.5, -17);
      c.stroke();
      c.fillStyle = "#38bdf8"; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-13.5, -15); c.quadraticCurveTo(-16.5, -10.5, -13.5, -9); c.quadraticCurveTo(-10.5, -10.5, -13.5, -15); c.fill(); c.stroke();
      c.strokeStyle = "#9d174d"; c.lineWidth = 1.9;
      c.beginPath(); c.moveTo(-4, -10); c.quadraticCurveTo(-2, -12.5, 0, -10); c.quadraticCurveTo(2, -7.5, 4, -10); c.stroke();
    } else {
      c.fillStyle = "rgba(244, 114, 182, 0.32)";
      c.beginPath();
      c.ellipse(-10, -13.5, 3.3, 1.7, 0, 0, Math.PI * 2);
      c.ellipse(10, -13.5, 3.3, 1.7, 0, 0, Math.PI * 2);
      c.fill();

      const isBlinking = (t % 4) > 3.84 && slashTimer <= 0;
      c.save();
      c.translate(0, -20);
      c.scale(1, isBlinking ? 0.1 : 1);

      const eyeG = c.createLinearGradient(0, -4, 0, 4);
      eyeG.addColorStop(0, "#1e3a8a");
      eyeG.addColorStop(1, "#60a5fa");

      for (const s of [-1, 1]) {
        const sx = s * 7.8;
        c.fillStyle = "#ffffff";
        c.beginPath();
        c.ellipse(sx, 0, 4.2, 3.7, s * -0.15, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = OL;
        c.lineWidth = 1.4;
        c.stroke();

        c.fillStyle = eyeG;
        c.beginPath();
        c.ellipse(sx - s * 0.3, 0.2, 2.7, 3.2, 0, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = "#0f172a";
        c.beginPath();
        c.arc(sx - s * 0.3, 0.3, 1.4, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = "#ffffff";
        c.beginPath();
        c.arc(sx - 1.1, -1.2, 1.15, 0, Math.PI * 2);
        c.fill();

        c.strokeStyle = OL;
        c.lineWidth = 2.1;
        c.beginPath();
        c.moveTo(sx - s * 4.5, -1.2);
        c.quadraticCurveTo(sx, -4.5, sx + s * 4.8, -3.1);
        c.stroke();
      }
      c.restore();

      c.strokeStyle = "#1e293b";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(-12.5, -27); c.quadraticCurveTo(-7.8, -29.5, -3.2, -27);
      c.moveTo(3.2, -27);   c.quadraticCurveTo(7.8, -29.5, 12.5, -27);
      c.stroke();

      c.strokeStyle = "#c28664";
      c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(0, -15); c.lineTo(0.8, -13.2); c.stroke();

      c.strokeStyle = "#7c2d12";
      c.lineWidth = 1.7;
      c.beginPath(); c.moveTo(-3.2, -9.8); c.quadraticCurveTo(0, -7.8, 3.2, -9.8); c.stroke();
    }

    const hairG = c.createLinearGradient(0, -54, 0, 8);
    hairG.addColorStop(0, "#64748b");
    hairG.addColorStop(0.42, "#3b5278");
    hairG.addColorStop(1, "#1e293b");
    c.fillStyle = hairG;
    c.strokeStyle = OL;
    c.lineWidth = 2;

    c.beginPath();
    c.moveTo(0, -52);
    c.bezierCurveTo(-16, -53, -24, -38, -23, -17);
    c.bezierCurveTo(-22, -2, -15, 5, -5, 6.5);
    c.bezierCurveTo(-11.5, 0.5, -14.5, -10, -14, -23);
    c.quadraticCurveTo(-12.5, -37, 0, -42);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(0, -52);
    c.bezierCurveTo(16, -53, 24, -38, 23, -17);
    c.bezierCurveTo(22, -2, 15, 5, 5, 6.5);
    c.bezierCurveTo(11.5, 0.5, 14.5, -10, 14, -23);
    c.quadraticCurveTo(12.5, -37, 0, -42);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(-2, -43);
    c.quadraticCurveTo(-10, -33, -7, -21);
    c.quadraticCurveTo(-4, -32, 0, -41);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "rgba(226, 232, 240, 0.55)";
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(-14.5, -43); c.quadraticCurveTo(-19.5, -26, -15.5, -6);
    c.moveTo(14.5, -43);  c.quadraticCurveTo(19.5, -26, 15.5, -6);
    c.moveTo(-12, -46);   c.quadraticCurveTo(-6, -50, -2, -48);
    c.moveTo(2, -48);     c.quadraticCurveTo(6, -50, 12, -46);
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
    const OL = "#0f172a";

    let bodyY = 0;
    let bodyRot = 0;
    let scaleY = 1;
    let headY = 0;
    let headRot = 0;
    let legLPhase = 0;
    let legRPhase = 0;
    let rHandX = 6;
    let rHandY = 20;
    let swordRot = 0.62;
    let lHandX = -6;
    let lHandY = 20;
    let skirtSway = 0;
    let spiritY = 0;
    let spiritScale = 1;
    let crestAlpha = tier === 4 ? 0.9 : 0;
    let attackProg = 0;
    const isHurt = hurtTimer > 0;
    const breathe = Math.sin(t * 3.5);

    if (isHurt) {
      const hp = Math.max(0, Math.min(1, 1 - hurtTimer));
      const bump = Math.sin(hp * Math.PI);
      bodyY = bump * 7;
      scaleY = 1 - bump * 0.08;
      headY = bump * 3;
      rHandX = 11 + bump * 3;
      rHandY = 10 - bump * 4;
      swordRot = 1.1 + bump * 0.25;
      lHandX = -11 - bump * 3;
      lHandY = 10 - bump * 4;
    } else if (slashTimer > 0) {
      attackProg = Math.max(0, Math.min(1, 1 - slashTimer));
      if (attackProg < 0.24) {
        const k = attackProg / 0.24;
        bodyY = 4 * k;
        bodyRot = 0.09 * k;
        scaleY = 1 - 0.06 * k;
        headRot = 0.05 * k;
        rHandX = 6 + 7 * k;
        rHandY = 20 - 10 * k;
        swordRot = 0.62 + 0.72 * k;
        lHandX = -6 - 4 * k;
        lHandY = 20 - 4 * k;
        spiritY = 4 * k;
        crestAlpha = Math.max(crestAlpha, k);
      } else if (attackProg < 0.5) {
        const k = (attackProg - 0.24) / 0.26;
        bodyY = 4 - 10 * k;
        bodyRot = 0.09 - 0.19 * k;
        scaleY = 0.94 + 0.09 * k;
        headRot = 0.05 - 0.11 * k;
        rHandX = 13 - 45 * k;
        rHandY = 10 - Math.sin(k * Math.PI) * 18 - 10 * k;
        swordRot = 1.34 - 2.8 * k;
        lHandX = -10 + 2 * k;
        lHandY = 16 - 6 * k;
        skirtSway = -4 * k;
        spiritY = 4 - 24 * k;
        spiritScale = 1 + 0.14 * k;
        crestAlpha = 1;
      } else {
        const k = (attackProg - 0.5) / 0.5;
        bodyY = -6 * (1 - k);
        bodyRot = -0.1 * (1 - k);
        scaleY = 1.03 - 0.03 * k;
        headRot = -0.06 * (1 - k);
        rHandX = -32 + 38 * k;
        rHandY = 0 + 20 * k;
        swordRot = -1.46 + 2.08 * k;
        lHandX = -8 + 2 * k;
        lHandY = 10 + 10 * k;
        skirtSway = -4 * (1 - k);
        spiritY = -20 * (1 - k);
        spiritScale = 1.14 - 0.14 * k;
        crestAlpha = Math.max(crestAlpha, 1 - k);
      }
    } else if (isWalking) {
      const wp = t * 14;
      const swing = Math.sin(wp);
      bodyY = 1.5 - Math.abs(swing) * 4;
      bodyRot = -swing * 0.04;
      legLPhase = swing;
      legRPhase = -swing;
      rHandX = 6;
      rHandY = 20 - swing * 4.5;
      swordRot = 0.62 + swing * 0.14;
      lHandX = -6;
      lHandY = 20 + swing * 4.5;
      headRot = Math.cos(wp * 2) * 0.02;
      skirtSway = -swing * 2.5;
    } else {
      bodyY = (breathe + 1) * 1.1;
      scaleY = 1 - (breathe + 1) * 0.01;
      rHandY = 20 + breathe * 1.1;
      swordRot = 0.62 - breathe * 0.04;
      lHandY = 20 + breathe * 1.1;
      headRot = breathe * 0.02;
    }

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

    // 1. 加長雙腿與棕色短靴
    c.save();
    c.translate(-7.2, -21);
    drawBootFrontBack(c, legLPhase, true);
    c.restore();
    c.save();
    c.translate(7.2, -21);
    drawBootFrontBack(c, legRPhase, true);
    c.restore();

    // 2. 雙手（右手持匕首）
    drawBareArmWithPuff(c, -13.5, -51, lHandX, lHandY, false, null, tier, t, crestAlpha * 0.7, false);
    drawBareArmWithPuff(c, 13.5, -51, rHandX, rHandY, true, swordRot, tier, t, 0, true);

    // 3. 奶油白荷葉邊襯裙下擺
    c.fillStyle = "#fef3c7";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-21 + skirtSway * 0.5, -16);
    for (let x = -21; x <= 21; x += 5.25) {
      c.quadraticCurveTo(x + 2.6 + skirtSway * 0.5, -10.5, x + 5.25 + skirtSway * 0.5, -15.5);
    }
    c.lineTo(19, -20);
    c.lineTo(-19, -20);
    c.closePath();
    c.fill();
    c.stroke();

    // 4. 橘棕色長裙背面
    const skirtG = c.createLinearGradient(0, -38, 0, -14);
    skirtG.addColorStop(0, "#ea580c");
    skirtG.addColorStop(0.55, "#c2410c");
    skirtG.addColorStop(1, "#9a3412");
    c.fillStyle = skirtG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-10, -38);
    c.lineTo(10, -38);
    c.quadraticCurveTo(18.5, -26, 22 + skirtSway * 0.5, -15);
    c.quadraticCurveTo(0, -12.5, -22 + skirtSway * 0.5, -15);
    c.quadraticCurveTo(-18.5, -26, -10, -38);
    c.closePath();
    c.fill();
    c.stroke();

    c.fillStyle = "#fef3c7";
    c.strokeStyle = OL;
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-12.5, -23.5);
    c.lineTo(-19.5 + skirtSway * 0.4, -15);
    c.lineTo(-12, -14.2);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#7c2d12";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-6, -34); c.lineTo(-10 + skirtSway * 0.3, -15);
    c.moveTo(0, -34);  c.lineTo(0 + skirtSway * 0.3, -14);
    c.moveTo(6, -34);  c.lineTo(10 + skirtSway * 0.3, -15);
    c.stroke();

    // 5. 裸露上背與短頸部
    const skinG = c.createLinearGradient(0, -64, 0, -48);
    skinG.addColorStop(0, "#ffe4cc");
    skinG.addColorStop(1, "#f2b890");
    c.fillStyle = skinG;
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-14, -50);
    c.quadraticCurveTo(-13, -56, -4.5, -57);
    c.lineTo(-4.5, -66);
    c.lineTo(4.5, -66);
    c.lineTo(4.5, -57);
    c.quadraticCurveTo(13, -56, 14, -50);
    c.lineTo(11, -45);
    c.lineTo(-11, -45);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "#0f172a";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-4.5, -58.5);
    c.quadraticCurveTo(0, -57.5, 4.5, -58.5);
    c.stroke();

    // 6. 酒紅色馬甲背面
    const corsetG = c.createLinearGradient(0, -53, 0, -34);
    corsetG.addColorStop(0, "#be123c");
    corsetG.addColorStop(0.55, "#881337");
    corsetG.addColorStop(1, "#4c0519");
    c.fillStyle = corsetG;
    c.strokeStyle = "#334155";
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-12, -51);
    c.quadraticCurveTo(0, -49, 12, -51);
    c.lineTo(9.5, -38);
    c.lineTo(12, -33.5);
    c.lineTo(2, -35.5);
    c.lineTo(0, -33);
    c.lineTo(-2, -35.5);
    c.lineTo(-12, -33.5);
    c.lineTo(-9.5, -38);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = OL;
    c.lineWidth = 1.2;
    c.stroke();

    c.strokeStyle = "#334155";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-4, -50); c.lineTo(-3.5, -34.5);
    c.moveTo(4, -50);  c.lineTo(3.5, -34.5);
    c.stroke();

    // 7. 後腰小巧短匕首鞘
    c.save();
    c.translate(0, -34);
    c.rotate((-15 * Math.PI) / 180);
    c.fillStyle = "#334155";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    c.beginPath();
    c.roundRect(-13, -2.5, 25, 5, 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#fbbf24";
    c.beginPath();
    c.roundRect(7, -2.5, 5, 5, 1.5);
    c.fill();
    c.stroke();
    c.restore();

    // 8. 頭部
    c.save();
    c.translate(0, -55.5 + headY);
    c.rotate(headRot);

    const hairG = c.createLinearGradient(0, -54, 0, 8);
    hairG.addColorStop(0, "#64748b");
    hairG.addColorStop(0.45, "#3b5278");
    hairG.addColorStop(1, "#1e293b");
    c.fillStyle = hairG;
    c.strokeStyle = OL;
    c.lineWidth = 2;

    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(s * 14, -22);
      c.quadraticCurveTo(s * 20, -4, s * 10, 6);
      c.quadraticCurveTo(s * 11, -3, s * 10, -17);
      c.closePath();
      c.fill();
      c.stroke();
    }

    c.beginPath();
    c.moveTo(0, -53);
    c.bezierCurveTo(-19, -53, -23, -36, -19, -13);
    c.quadraticCurveTo(0, -8, 19, -13);
    c.bezierCurveTo(23, -36, 19, -53, 0, -53);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "rgba(226, 232, 240, 0.52)";
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(-14, -41); c.quadraticCurveTo(-8, -28, -2, -13);
    c.moveTo(14, -41);  c.quadraticCurveTo(8, -28, 2, -13);
    c.moveTo(-5, -49);  c.quadraticCurveTo(-2, -31, -1, -13);
    c.moveTo(5, -49);   c.quadraticCurveTo(2, -31, 1, -13);
    c.stroke();

    const ponySwing = Math.sin(t * 5.5) * 3.5 + (isWalking ? Math.sin(t * 14) * 7.5 : 0);
    const ponyBackG = c.createLinearGradient(0, -14, ponySwing, 23);
    ponyBackG.addColorStop(0, "#475569");
    ponyBackG.addColorStop(0.55, "#3b5278");
    ponyBackG.addColorStop(1, "#1e293b");
    c.fillStyle = ponyBackG;
    c.strokeStyle = OL;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-6, -14);
    c.quadraticCurveTo(-18 + ponySwing * 0.4, 1, -14 + ponySwing, 20);
    c.quadraticCurveTo(-5 + ponySwing * 0.8, 15, -2 + ponySwing * 0.9, 23);
    c.quadraticCurveTo(6 + ponySwing * 0.8, 15, 14 + ponySwing, 20);
    c.quadraticCurveTo(18 + ponySwing * 0.4, 1, 6, -14);
    c.closePath();
    c.fill();
    c.stroke();

    c.strokeStyle = "rgba(226, 232, 240, 0.48)";
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(-3, -9); c.quadraticCurveTo(-8 + ponySwing * 0.5, 3, -8 + ponySwing * 0.9, 16);
    c.moveTo(3, -9);  c.quadraticCurveTo(8 + ponySwing * 0.5, 3, 8 + ponySwing * 0.9, 16);
    c.stroke();

    c.fillStyle = "#334155";
    c.strokeStyle = OL;
    c.lineWidth = 1.8;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(0, -14);
      c.quadraticCurveTo(s * 12, -22, s * 14, -14);
      c.quadraticCurveTo(s * 12, -7, 0, -13);
      c.closePath();
      c.fill();
      c.stroke();

      c.beginPath();
      c.moveTo(s * 2, -12);
      c.quadraticCurveTo(s * 8 + ponySwing * 0.3, -2, s * 10 + ponySwing * 0.5, 5);
      c.lineTo(s * 5 + ponySwing * 0.5, 6);
      c.quadraticCurveTo(s * 4 + ponySwing * 0.3, -1, 0, -12);
      c.closePath();
      c.fill();
      c.stroke();
    }
    c.fillStyle = "#1e293b";
    c.beginPath();
    c.arc(0, -13.5, 3, 0, Math.PI * 2);
    c.fill();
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
   * 繪製 Q 版女性角色（支援 4 方向與 4 階匕首武器）
   * @param {CanvasRenderingContext2D} c
   * @param {number} hx 角色中心 X
   * @param {number} hy 角色中心 Y
   * @param {number} cell 格子大小
   * @param {number} t 動畫時間（秒）
   * @param {number} heroScale 角色縮放倍率
   * @param {number} hurtTimer 受傷計時 (0~1)
   * @param {number} slashTimer 揮擊計時 (0~1)
   * @param {boolean} isWalking 是否移動中
   * @param {number|string} facing 方向：1/"right", -1/"left", "up", "down"
   * @param {number} swordTier 武器階級 1~4
   */
  function drawHero(c, hx, hy, cell, t, heroScale, hurtTimer, slashTimer, isWalking, facing, swordTier) {
    const tier = FORCE_TIER !== null ? FORCE_TIER : (swordTier || 1);
    const dir = normalizeDirection(facing);

    c.save();
    const s = (cell * heroScale * 0.88) / 112;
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