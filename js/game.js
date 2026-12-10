/* ============================================================
   VeloMoto Arcade — top-down driving game
   ============================================================ */
(function () {
    'use strict';

    var TAU = Math.PI * 2;
    var WORLD_SIZE = 4200;
    var TILE = 70;
    var COLS = WORLD_SIZE / TILE;
    var ROWS = WORLD_SIZE / TILE;
    var PX_PER_KMH = 5;
    var CAR_R = 17;
    var MAX_PARTICLES = 260;

    var CATEGORY_META = {
        bike: { label: 'Велосипед', speedKmh: 58, accel: 1.05, turn: 3.15, grip: 1.18, offroad: 0.55, color: '#4a9eff', icon: 'bicycle', sprite: 'bike' },
        moto: { label: 'Мотоцикл', speedKmh: 132, accel: 1.35, turn: 2.35, grip: 0.96, offroad: 0.42, color: '#ff5252', icon: 'motorcycle', sprite: 'moto' },
        emoto: { label: 'Электро-мото', speedKmh: 104, accel: 1.5, turn: 2.6, grip: 1.02, offroad: 0.38, color: '#00d4ff', icon: 'motorcycle', sprite: 'moto' },
        emtb: { label: 'Электро-МТБ', speedKmh: 66, accel: 1.1, turn: 2.95, grip: 1.12, offroad: 0.3, color: '#7bd94a', icon: 'bicycle', sprite: 'bike' },
        escooter: { label: 'Электросамокат', speedKmh: 72, accel: 1.2, turn: 3.25, grip: 1.06, offroad: 1.15, color: '#ffb648', icon: 'bolt', sprite: 'scooter' }
    };

    var CATEGORIES = [
        { key: 'all', label: 'Все' },
        { key: 'bike', label: 'Велосипеды' },
        { key: 'moto', label: 'Мотоциклы' },
        { key: 'emoto', label: 'Электро-мото' },
        { key: 'emtb', label: 'Электро-МТБ' },
        { key: 'escooter', label: 'Самокаты' }
    ];

    var VEHICLES = [
        { name: 'Santa Cruz V10', cat: 'bike', image: 'images/santacruz-v10.png' },
        { name: 'Trek Slash 9.9', cat: 'bike', image: 'images/trek-slash-99.jpg' },
        { name: 'Cannondale Jekyll 1', cat: 'bike', image: 'images/cannondale-jekyll-1.jpg' },
        { name: 'Giant XTC Advanced SL 29', cat: 'bike', image: 'images/giant-xtc-advanced-sl-29.jpg' },
        { name: 'Scott Spark RC 900 World Cup', cat: 'bike', image: 'images/scott-spark-rc-900-world-cup.jpg' },

        { name: 'Yamaha YZ125 (2023)', cat: 'moto', image: 'images/yamaha-yz125-2023.webp' },
        { name: 'Kawasaki KX450 (2025)', cat: 'moto', image: 'images/kawasaki-kx450-2025.webp' },
        { name: 'Honda CRF250R (2012)', cat: 'moto', image: 'images/honda-crf250r-2012.webp' },
        { name: 'Suzuki RM-Z250 (2022)', cat: 'moto', image: 'images/suzuki-rmz250-2022.webp' },
        { name: 'KTM 300 XC-W (2008)', cat: 'moto', image: 'images/ktm-300-xcw-2008-new.webp' },
        { name: 'KTM 300 XC-W (2011)', cat: 'moto', image: 'images/ktm-300-xcw-2011.webp' },

        { name: 'Segway X260', cat: 'emoto', image: 'images/electric/segway-x260.jpg' },
        { name: 'Sur-Ron Light Bee X', cat: 'emoto', image: 'images/electric/sur-ron-light-bee-x.jpg' },
        { name: 'Talaria Sting R MX4', cat: 'emoto', image: 'images/electric/talaria-sting-r-mx4.jpg' },
        { name: 'Zero FX', cat: 'emoto', image: 'images/electric/zero-fx.jpg' },
        { name: 'KTM Freeride E-XC', cat: 'emoto', image: 'images/electric/ktm-freeride-e-xc.jpg' },
        { name: 'Cake Kalk OR', cat: 'emoto', image: 'images/electric/cake-kalk-or.jpg' },
        { name: 'LiveWire S2 Del Mar', cat: 'emoto', image: 'images/electric/livewire-s2-del-mar.jpg' },
        { name: 'Stark Varg', cat: 'emoto', image: 'images/electric/stark-varg.png' },

        { name: 'Stels e-MTB 27.5', cat: 'emtb', image: 'images/electric/stels-e-mtb-27-5.jpg' },
        { name: 'Forward e-bike 3.0', cat: 'emtb', image: 'images/electric/forward-e-bike-3-0.jpg' },
        { name: 'Merida eOne-Sixty 500', cat: 'emtb', image: 'images/electric/merida-eone-sixty-500.jpg' },
        { name: 'Trek Rail 7', cat: 'emtb', image: 'images/electric/trek-rail-7.jpg' },
        { name: 'Giant Trance X E+ 2', cat: 'emtb', image: 'images/electric/giant-trance-x-e-plus-2.jpg' },
        { name: 'Cannondale Moterra Neo 3', cat: 'emtb', image: 'images/electric/cannondale-moterra-neo-3.jpg' },
        { name: 'Haibike AllMtn 6', cat: 'emtb', image: 'images/electric/haibike-allmtn-6.jpg' },
        { name: 'Specialized Turbo Levo', cat: 'emtb', image: 'images/electric/specialized-turbo-levo.jpg' },
        { name: 'Scott Patron eRide 900', cat: 'emtb', image: 'images/electric/scott-patron-eride-900.jpg' },
        { name: 'Orbea Wild H10', cat: 'emtb', image: 'images/electric/orbea-wild-h10.jpg' },
        { name: 'Santa Cruz Heckler 9', cat: 'emtb', image: 'images/electric/santa-cruz-heckler-9.jpg' },

        { name: 'Kugoo M4 Pro', cat: 'escooter', image: 'images/electric/kugoo-m4-pro.jpg' },
        { name: 'Xiaomi Electric Scooter 4 Pro', cat: 'escooter', image: 'images/electric/xiaomi-electric-scooter-4-pro.jpg' },
        { name: 'Ninebot KickScooter F2 Pro', cat: 'escooter', image: 'images/electric/ninebot-kickscooter-f2-pro.jpg' },
        { name: 'Ninebot KickScooter Max G2', cat: 'escooter', image: 'images/electric/ninebot-kickscooter-max-g2.jpg' },
        { name: 'Dualtron Mini', cat: 'escooter', image: 'images/electric/dualtron-mini.jpg' },
        { name: 'Segway P100S', cat: 'escooter', image: 'images/electric/segway-p100s.jpg' },
        { name: 'Kaabo Mantis 10', cat: 'escooter', image: 'images/electric/kaabo-mantis-10.jpg' },
        { name: 'Apollo Phantom', cat: 'escooter', image: 'images/electric/apollo-phantom.jpg' },
        { name: 'Kaabo Wolf Warrior 11', cat: 'escooter', image: 'images/electric/kaabo-wolf-warrior-11.jpg' },
        { name: 'Dualtron Thunder 2', cat: 'escooter', image: 'images/electric/dualtron-thunder-2.jpg' },
        { name: 'Kugoo F1 Pro', cat: 'escooter', image: 'images/electric/kugoo-f1-pro.jpg' },
        { name: 'Kugoo F3 Pro Max', cat: 'escooter', image: 'images/electric/kugoo-f3-pro-max.jpg' },
        { name: 'Kugoo G2 Ultra', cat: 'escooter', image: 'images/electric/kugoo-g2-ultra.jpg' }
    ];

    var ENVIRONMENTS = [
        { key: 'field', name: 'Поля', icon: 'wheat-awn', cls: 'field', desc: 'Простор, грунтовки и стога сена' },
        { key: 'city', name: 'Город', icon: 'city', cls: 'city', desc: 'Кварталы, дороги и парковки' },
        { key: 'motocross', name: 'Мотокросс', icon: 'flag-checkered', cls: 'motocross', desc: 'Кольцевая трасса с трамплинами' },
        { key: 'trail', name: 'Трейлы', icon: 'tree', cls: 'trail', desc: 'Лесная тропа, камни и бревна' }
    ];

    var SURFACES = [
        { name: 'grass', rgb: [64, 112, 58], speed: 0.62 },
        { name: 'asphalt', rgb: [57, 61, 68], speed: 1.0 },
        { name: 'dirt', rgb: [134, 103, 64], speed: 0.84 },
        { name: 'mud', rgb: [88, 66, 45], speed: 0.46 },
        { name: 'sand', rgb: [196, 170, 110], speed: 0.56 },
        { name: 'track', rgb: [152, 114, 72], speed: 0.97 },
        { name: 'sidewalk', rgb: [141, 143, 147], speed: 0.9 },
        { name: 'water', rgb: [47, 109, 140], speed: 0.3 }
    ];

    var TREE_GREENS = [
        ['#2f6b34', '#3d8a41', '#4fa653'],
        ['#346b3a', '#3f8144', '#58a35a'],
        ['#28602f', '#367a3b', '#4a944e'],
        ['#3a6b35', '#4a8540', '#5fa04f']
    ];

    var BUILDING_COLORS = ['#3f4a5c', '#48546a', '#374150', '#525f74', '#2f3846', '#5a6579', '#434e60'];
    var CAR_COLORS = ['#d64545', '#3f7fd6', '#e0e4ea', '#2f3a48', '#d9a441', '#4aa36a', '#8a5bd6', '#c9ced6'];

    // ------------------------------------------------------------
    // Utilities
    // ------------------------------------------------------------
    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }

    function mulberry32(seed) {
        var a = seed >>> 0;
        return function () {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            var t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function tileNoise(idx) {
        var x = Math.sin(idx * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
    }

    function surfaceAt(world, x, y) {
        var c = Math.floor(x / TILE);
        var r = Math.floor(y / TILE);
        if (c < 0 || r < 0 || c >= world.cols || r >= world.rows) return SURFACES[0];
        return SURFACES[world.surface[r * world.cols + c]];
    }

    function groundMultiplier(meta, surface) {
        if (surface.speed >= 0.995) return 1;
        var m = 1 - (1 - surface.speed) * meta.offroad;
        return clamp(m, 0.22, 1);
    }

    function rgbStr(rgb, v) {
        var r = clamp(Math.round(rgb[0] * v), 0, 255);
        var g = clamp(Math.round(rgb[1] * v), 0, 255);
        var b = clamp(Math.round(rgb[2] * v), 0, 255);
        return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    function roundRectPath(ctx, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    // ------------------------------------------------------------
    // World generation
    // ------------------------------------------------------------
    function createWorldBase(key, seed) {
        var cfg = null;
        for (var i = 0; i < ENVIRONMENTS.length; i++) {
            if (ENVIRONMENTS[i].key === key) cfg = ENVIRONMENTS[i];
        }
        return {
            key: key,
            name: cfg ? cfg.name : key,
            size: WORLD_SIZE,
            tile: TILE,
            cols: COLS,
            rows: ROWS,
            surface: new Uint8Array(COLS * ROWS),
            objects: [],
            pads: [],
            roadLines: [],
            start: { x: WORLD_SIZE / 2, y: WORLD_SIZE / 2, angle: 0 },
            rng: mulberry32(seed),
            checkpoint: null
        };
    }

    function setSurface(world, c, r, type) {
        if (c < 0 || r < 0 || c >= world.cols || r >= world.rows) return;
        world.surface[r * world.cols + c] = type;
    }

    function paintCircle(world, cx, cy, radius, type) {
        var c0 = Math.max(0, Math.floor((cx - radius) / TILE));
        var c1 = Math.min(world.cols - 1, Math.floor((cx + radius) / TILE));
        var r0 = Math.max(0, Math.floor((cy - radius) / TILE));
        var r1 = Math.min(world.rows - 1, Math.floor((cy + radius) / TILE));
        for (var r = r0; r <= r1; r++) {
            for (var c = c0; c <= c1; c++) {
                var px = (c + 0.5) * TILE;
                var py = (r + 0.5) * TILE;
                var dx = px - cx, dy = py - cy;
                if (dx * dx + dy * dy <= radius * radius) setSurface(world, c, r, type);
            }
        }
    }

    function addObj(world, obj) {
        if (!obj.shape) obj.shape = 'circle';
        if (obj.shape === 'rect') obj.cull = Math.hypot(obj.w, obj.h) / 2 + 18;
        else obj.cull = (obj.r || 12) + 18;
        world.objects.push(obj);
        return obj;
    }

    function nearStart(world, x, y, radius) {
        var dx = x - world.start.x, dy = y - world.start.y;
        return dx * dx + dy * dy < radius * radius;
    }

    function addTree(world, x, y, scale) {
        var greens = TREE_GREENS[Math.floor(world.rng() * TREE_GREENS.length)];
        addObj(world, {
            kind: 'tree', x: x, y: y, r: 22 * scale, solid: true,
            deep: greens[0], mid: greens[1], light: greens[2]
        });
    }

    function addFenceRun(world, x1, y1, x2, y2) {
        var len = Math.hypot(x2 - x1, y2 - y1);
        var ang = Math.atan2(y2 - y1, x2 - x1);
        var step = 74;
        var n = Math.max(1, Math.round(len / step));
        for (var i = 0; i < n; i++) {
            var t0 = i / n, t1 = (i + 1) / n;
            var ax = lerp(x1, x2, t0), ay = lerp(y1, y2, t0);
            var bx = lerp(x1, x2, t1), by = lerp(y1, y2, t1);
            addObj(world, {
                kind: 'fence', x: (ax + bx) / 2, y: (ay + by) / 2,
                r: 8, solid: true, angle: ang, len: len / n + 6
            });
        }
    }

    function genField(world) {
        var rng = world.rng;
        world.surface.fill(0);
        world.start.x = WORLD_SIZE / 2;
        world.start.y = WORLD_SIZE / 2 + 180;
        world.start.angle = -Math.PI / 2;

        for (var i = 0; i < 18; i++) {
            var cx = 220 + rng() * (WORLD_SIZE - 440);
            var cy = 220 + rng() * (WORLD_SIZE - 440);
            paintCircle(world, cx, cy, 110 + rng() * 220, 2);
        }

        var pondX = WORLD_SIZE * 0.74;
        var pondY = WORLD_SIZE * 0.68;
        paintCircle(world, pondX, pondY, 330, 4);
        paintCircle(world, pondX, pondY, 255, 7);

        for (var k = 0; k < 9; k++) {
            var bx = 260 + rng() * (WORLD_SIZE - 520);
            var by = 260 + rng() * (WORLD_SIZE - 520);
            if (nearStart(world, bx, by, 420)) continue;
            var count = 5 + Math.floor(rng() * 10);
            for (var t = 0; t < count; t++) {
                var tx = bx + (rng() - 0.5) * 420;
                var ty = by + (rng() - 0.5) * 420;
                if (tx < 80 || ty < 80 || tx > WORLD_SIZE - 80 || ty > WORLD_SIZE - 80) continue;
                if (nearStart(world, tx, ty, 260)) continue;
                addTree(world, tx, ty, 0.8 + rng() * 0.8);
            }
        }

        for (var f = 0; f < 3; f++) {
            var fx = 400 + rng() * (WORLD_SIZE - 1400);
            var fy = 400 + rng() * (WORLD_SIZE - 1400);
            var fw = 500 + rng() * 420;
            var fh = 380 + rng() * 320;
            addFenceRun(world, fx, fy, fx + fw, fy);
            addFenceRun(world, fx + fw, fy, fx + fw, fy + fh);
            addFenceRun(world, fx + fw, fy + fh, fx, fy + fh);
            addFenceRun(world, fx, fy + fh, fx, fy);
        }

        for (var h = 0; h < 26; h++) {
            var hx = 180 + rng() * (WORLD_SIZE - 360);
            var hy = 180 + rng() * (WORLD_SIZE - 360);
            if (nearStart(world, hx, hy, 300)) continue;
            addObj(world, { kind: 'hay', x: hx, y: hy, r: 20, solid: true, shade: rng() });
        }

        for (var ro = 0; ro < 18; ro++) {
            var rx = 160 + rng() * (WORLD_SIZE - 320);
            var ry = 160 + rng() * (WORLD_SIZE - 320);
            if (nearStart(world, rx, ry, 260)) continue;
            addObj(world, { kind: 'rock', x: rx, y: ry, r: 15 + rng() * 12, solid: true, seed: rng() });
        }
    }

    function genCity(world) {
        var rng = world.rng;
        world.surface.fill(0);

        for (var r = 0; r < world.rows; r++) {
            for (var c = 0; c < world.cols; c++) {
                var road = (c % 8 < 2) || (r % 8 < 2);
                if (road) {
                    setSurface(world, c, r, 1);
                } else {
                    var edge = (c % 8 === 2) || (c % 8 === 7) || (r % 8 === 2) || (r % 8 === 7);
                    setSurface(world, c, r, edge ? 6 : 0);
                }
            }
        }

        for (var rr = 0; rr < 60; rr += 8) {
            var lineY = (rr + 1) * TILE;
            world.roadLines.push({ x1: 0, y1: lineY, x2: WORLD_SIZE, y2: lineY, horizontal: true });
        }
        for (var cc = 0; cc < 60; cc += 8) {
            var lineX = (cc + 1) * TILE;
            world.roadLines.push({ x1: lineX, y1: 0, x2: lineX, y2: WORLD_SIZE, horizontal: false });
        }

        for (var br = 0; br < 8; br++) {
            for (var bc = 0; bc < 8; bc++) {
                var x0 = (bc * 8 + 2) * TILE;
                var y0 = (br * 8 + 2) * TILE;
                var x1 = Math.min(WORLD_SIZE, (bc * 8 + 8) * TILE);
                var y1 = Math.min(WORLD_SIZE, (br * 8 + 8) * TILE);
                var iw = x1 - x0, ih = y1 - y0;
                if (iw < 130 || ih < 130) continue;
                var cx = (x0 + x1) / 2;
                var cy = (y0 + y1) / 2;

                if (rng() < 0.24) {
                    for (var pt = 0; pt < 6; pt++) {
                        addTree(world, cx + (rng() - 0.5) * iw * 0.7, cy + (rng() - 0.5) * ih * 0.7, 0.7 + rng() * 0.5);
                    }
                    continue;
                }

                var bw = iw - 34 - rng() * Math.max(0, iw - 150);
                var bh = ih - 34 - rng() * Math.max(0, ih - 150);
                bw = Math.max(110, bw);
                bh = Math.max(110, bh);
                addObj(world, {
                    kind: 'building', x: cx, y: cy, w: bw, h: bh, solid: true, shape: 'rect',
                    color: BUILDING_COLORS[Math.floor(rng() * BUILDING_COLORS.length)],
                    seed: rng()
                });
            }
        }

        for (var carI = 0; carI < 34; carI++) {
            var horizontal = rng() < 0.5;
            if (horizontal) {
                var roadRow = (Math.floor(rng() * 7) * 8) * TILE;
                var cxx = 160 + rng() * (WORLD_SIZE - 320);
                var cyy = roadRow + TILE * (0.5 + rng() * 1.2);
                if (nearStart(world, cxx, cyy, 260)) continue;
                addObj(world, {
                    kind: 'car', x: cxx, y: cyy, w: 64, h: 30, solid: true, shape: 'rect',
                    angle: 0, color: CAR_COLORS[Math.floor(rng() * CAR_COLORS.length)]
                });
            } else {
                var roadCol = (Math.floor(rng() * 7) * 8) * TILE;
                var cxx2 = roadCol + TILE * (0.5 + rng() * 1.2);
                var cyy2 = 160 + rng() * (WORLD_SIZE - 320);
                if (nearStart(world, cxx2, cyy2, 260)) continue;
                addObj(world, {
                    kind: 'car', x: cxx2, y: cyy2, w: 64, h: 30, solid: true, shape: 'rect',
                    angle: Math.PI / 2, color: CAR_COLORS[Math.floor(rng() * CAR_COLORS.length)]
                });
            }
        }

        for (var li = 0; li < 30; li++) {
            var lx = (Math.floor(rng() * 7) * 8 + 2) * TILE;
            var ly = (Math.floor(rng() * 7) * 8 + 2) * TILE;
            addObj(world, { kind: 'lamp', x: lx, y: ly, r: 5, solid: true });
        }

        world.start.x = 3 * TILE;
        world.start.y = 24.5 * TILE;
        world.start.angle = 0;
    }

    function genMotocross(world) {
        var rng = world.rng;
        var cx = WORLD_SIZE / 2;
        var cy = WORLD_SIZE / 2;
        world.surface.fill(0);

        paintCircle(world, cx, cy, 1820, 2);

        var inner = 980, outer = 1520;
        for (var r = 0; r < world.rows; r++) {
            for (var c = 0; c < world.cols; c++) {
                var px = (c + 0.5) * TILE;
                var py = (r + 0.5) * TILE;
                var dx = px - cx, dy = py - cy;
                var dist = Math.hypot(dx, dy);
                if (dist > 1820) continue;
                var ang = Math.atan2(dy, dx);
                var wob = Math.sin(ang * 3 + 0.7) * 120 + Math.cos(ang * 5 + 1.3) * 62;
                var mid = (inner + outer) / 2 + wob * 0.65;
                var half = (outer - inner) / 2 + wob * 0.12;
                if (Math.abs(dist - mid) < half) setSurface(world, c, r, 5);
            }
        }

        function trackPoint(ang) {
            var wob = Math.sin(ang * 3 + 0.7) * 120 + Math.cos(ang * 5 + 1.3) * 62;
            var mid = (inner + outer) / 2 + wob * 0.65;
            var half = (outer - inner) / 2 + wob * 0.12;
            return { x: cx + Math.cos(ang) * mid, y: cy + Math.sin(ang) * mid, mid: mid, half: half };
        }

        [0.55, 2.0, 3.55, 5.05].forEach(function (ang) {
            var p = trackPoint(ang);
            world.pads.push({ x: p.x, y: p.y, w: 190, h: 120, angle: ang + Math.PI / 2 });
        });

        for (var a = 0; a < TAU; a += 0.16) {
            var tp = trackPoint(a);
            addObj(world, {
                kind: 'cone', x: cx + Math.cos(a) * (tp.mid - tp.half + 26),
                y: cy + Math.sin(a) * (tp.mid - tp.half + 26), r: 10, solid: true
            });
            addObj(world, {
                kind: 'cone', x: cx + Math.cos(a) * (tp.mid + tp.half - 26),
                y: cy + Math.sin(a) * (tp.mid + tp.half - 26), r: 10, solid: true
            });
        }

        for (var fi = 0; fi < 22; fi++) {
            var fang = rng() * TAU;
            var fr = 1700 + rng() * 120;
            addObj(world, { kind: 'flag', x: cx + Math.cos(fang) * fr, y: cy + Math.sin(fang) * fr, r: 8, solid: false, seed: rng() });
        }
        for (var h = 0; h < 22; h++) {
            var hang = rng() * TAU;
            var hr = 1620 + rng() * 230;
            addObj(world, { kind: 'hay', x: cx + Math.cos(hang) * hr, y: cy + Math.sin(hang) * hr, r: 20, solid: true, shade: rng() });
        }
        for (var t = 0; t < 90; t++) {
            var tang = rng() * TAU;
            var tr = 1850 + rng() * 260;
            addTree(world, cx + Math.cos(tang) * tr, cy + Math.sin(tang) * tr, 0.8 + rng() * 0.7);
        }

        var startAng = -Math.PI / 2;
        var sp = trackPoint(startAng);
        world.start.x = sp.x;
        world.start.y = sp.y;
        world.start.angle = startAng + Math.PI / 2;
    }

    function trailPathY(x) {
        var t = x / WORLD_SIZE;
        return WORLD_SIZE / 2 + Math.sin(t * Math.PI * 4 + 0.6) * WORLD_SIZE * 0.2 + Math.sin(t * Math.PI * 9 + 2.1) * WORLD_SIZE * 0.045;
    }

    function genTrail(world) {
        var rng = world.rng;
        world.surface.fill(0);

        for (var r = 0; r < world.rows; r++) {
            for (var c = 0; c < world.cols; c++) {
                var px = (c + 0.5) * TILE;
                var py = (r + 0.5) * TILE;
                var dy = Math.abs(py - trailPathY(px));
                if (dy < 58) setSurface(world, c, r, 5);
                else if (dy < 122) setSurface(world, c, r, 2);
            }
        }

        for (var i = 0; i < 430; i++) {
            var x = 90 + rng() * (WORLD_SIZE - 180);
            var y = 90 + rng() * (WORLD_SIZE - 180);
            if (Math.abs(y - trailPathY(x)) < 165) continue;
            if (nearStart(world, x, y, 260)) continue;
            addTree(world, x, y, 0.7 + rng() * 0.85);
        }

        for (var ro = 0; ro < 70; ro++) {
            var rx = 120 + rng() * (WORLD_SIZE - 240);
            var side = rng() < 0.5 ? -1 : 1;
            var ry = trailPathY(rx) + side * (70 + rng() * 95);
            if (ry < 80 || ry > WORLD_SIZE - 80) continue;
            addObj(world, { kind: 'rock', x: rx, y: ry, r: 13 + rng() * 14, solid: true, seed: rng() });
        }

        for (var lo = 0; lo < 9; lo++) {
            var lx = 520 + rng() * (WORLD_SIZE - 1040);
            var ly = trailPathY(lx) + (rng() - 0.5) * 40;
            var ang = Math.atan2(trailPathY(lx + 2) - trailPathY(lx - 2), 4) + Math.PI / 2;
            addObj(world, { kind: 'log', x: lx, y: ly, w: 96, h: 18, solid: true, shape: 'rect', angle: ang, r: 20 });
        }

        for (var b = 0; b < 130; b++) {
            var bx = 100 + rng() * (WORLD_SIZE - 200);
            var by = 100 + rng() * (WORLD_SIZE - 200);
            if (Math.abs(by - trailPathY(bx)) < 110) continue;
            addObj(world, { kind: 'bush', x: bx, y: by, r: 14 + rng() * 12, solid: false, seed: rng() });
        }

        var sx = 260;
        var sy = trailPathY(sx);
        world.start.x = sx;
        world.start.y = sy;
        world.start.angle = Math.atan2(trailPathY(sx + 3) - trailPathY(sx - 3), 6);
    }

    function finalizeWorld(world) {
        world.solids = world.objects.filter(function (o) { return o.solid; });

        var colors = new Array(world.cols * world.rows);
        for (var i = 0; i < world.surface.length; i++) {
            var s = world.surface[i];
            var n = tileNoise(i);
            colors[i] = rgbStr(SURFACES[s].rgb, 0.92 + n * 0.16);
        }
        world.tileColors = colors;

        var mm = document.createElement('canvas');
        mm.width = 150;
        mm.height = 150;
        var mctx = mm.getContext('2d');
        var sx = 150 / world.cols;
        var sy = 150 / world.rows;
        for (var r = 0; r < world.rows; r++) {
            for (var c = 0; c < world.cols; c++) {
                mctx.fillStyle = colors[r * world.cols + c];
                mctx.fillRect(c * sx, r * sy, sx + 0.6, sy + 0.6);
            }
        }
        world.minimapCanvas = mm;

        respawnCheckpoint(world);
        return world;
    }

    function respawnCheckpoint(world) {
        var best = null;
        for (var i = 0; i < 260; i++) {
            var x = 240 + Math.random() * (world.size - 480);
            var y = 240 + Math.random() * (world.size - 480);
            var s = surfaceAt(world, x, y);
            if (s.name === 'water') continue;
            if (state.car && Math.hypot(x - state.car.x, y - state.car.y) < 420) continue;
            var ok = true;
            for (var k = 0; k < world.solids.length; k++) {
                var o = world.solids[k];
                var rr = (o.shape === 'rect' ? Math.max(o.w, o.h) / 2 : o.r) + 80;
                var dx = x - o.x, dy = y - o.y;
                if (dx * dx + dy * dy < rr * rr) { ok = false; break; }
            }
            if (ok) { best = { x: x, y: y }; break; }
        }
        if (!best) best = { x: world.start.x + 200, y: world.start.y - 200 };
        world.checkpoint = best;
    }

    var worldCache = {};

    function getWorld(key) {
        if (!worldCache[key]) {
            var seed = { field: 1301, city: 4242, motocross: 9091, trail: 7717 }[key] || 1234;
            var world = createWorldBase(key, seed);
            if (key === 'field') genField(world);
            else if (key === 'city') genCity(world);
            else if (key === 'motocross') genMotocross(world);
            else genTrail(world);
            worldCache[key] = finalizeWorld(world);
        }
        return worldCache[key];
    }

    // ------------------------------------------------------------
    // State & DOM
    // ------------------------------------------------------------
    var canvas = null;
    var ctx = null;
    var view = { w: 800, h: 600, dpr: 1 };
    var miniCanvas = null;
    var miniCtx = null;

    var state = {
        mode: 'menu',
        filter: 'all',
        vehicleIndex: 5,
        envKey: 'field',
        world: null,
        cam: { x: WORLD_SIZE / 2, y: WORLD_SIZE / 2, zoom: 1.1 },
        car: null,
        elapsed: 0,
        flags: 0,
        time: 0,
        demoT: 0,
        dustAcc: 0,
        lastTime: 0
    };

    var keys = {};
    var touch = { gas: false, brake: false, left: false, right: false, hand: false };
    var particles = [];
    var isTouch = ('ontouchstart' in window) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var el = {};

    function cacheDom() {
        el.shell = document.getElementById('gameShell');
        el.hud = document.getElementById('gameHud');
        el.menu = document.getElementById('gameMenu');
        el.pause = document.getElementById('pauseOverlay');
        el.touch = document.getElementById('touchControls');
        el.vehicleTabs = document.getElementById('vehicleTabs');
        el.vehicleGrid = document.getElementById('vehicleGrid');
        el.environmentGrid = document.getElementById('environmentGrid');
        el.selectedLabel = document.getElementById('selectedLabel');
        el.startBtn = document.getElementById('startBtn');
        el.hudVehicle = document.getElementById('hudVehicle');
        el.hudEnv = document.getElementById('hudEnv');
        el.hudSpeed = document.getElementById('hudSpeed');
        el.hudSpeedBar = document.getElementById('hudSpeedBar');
        el.hudFlags = document.getElementById('hudFlags');
        el.hudTimer = document.getElementById('hudTimer');
        el.soundBtn = document.getElementById('soundBtn');
        el.pauseBtn = document.getElementById('pauseBtn');
        el.menuBtn = document.getElementById('menuBtn');
        el.resumeBtn = document.getElementById('resumeBtn');
        el.pauseMenuBtn = document.getElementById('pauseMenuBtn');
        el.navToggle = document.getElementById('navToggle');
        el.navMenu = document.getElementById('navMenu');
    }

    // ------------------------------------------------------------
    // Audio
    // ------------------------------------------------------------
    var audio = { ctx: null, osc: null, filter: null, gain: null, ready: false, muted: false };

    function ensureAudio() {
        if (audio.ready) {
            if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume();
            return;
        }
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        try {
            var actx = new AC();
            var osc = actx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.value = 60;
            var filter = actx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 520;
            filter.Q.value = 3;
            var gain = actx.createGain();
            gain.gain.value = 0;
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(actx.destination);
            osc.start();
            audio.ctx = actx;
            audio.osc = osc;
            audio.filter = filter;
            audio.gain = gain;
            audio.ready = true;
        } catch (e) { /* audio not available */ }
    }

    function updateAudio(ratio, active) {
        if (!audio.ready) return;
        var t = audio.ctx.currentTime;
        var targetVol = (!active || audio.muted) ? 0 : (0.018 + ratio * 0.05);
        audio.osc.frequency.setTargetAtTime(52 + ratio * 170, t, 0.09);
        audio.filter.frequency.setTargetAtTime(300 + ratio * 900, t, 0.12);
        audio.gain.gain.setTargetAtTime(targetVol, t, 0.14);
    }

    function toggleSound() {
        audio.muted = !audio.muted;
        if (!audio.muted) ensureAudio();
        updateSoundButton();
        if (audio.muted) updateAudio(0, false);
    }

    function updateSoundButton() {
        if (!el.soundBtn) return;
        var icon = el.soundBtn.querySelector('i');
        if (icon) icon.className = audio.muted ? 'fas fa-volume-xmark' : 'fas fa-volume-high';
        el.soundBtn.classList.toggle('is-off', audio.muted);
        el.soundBtn.setAttribute('aria-label', audio.muted ? 'Включить звук' : 'Выключить звук');
    }

    // ------------------------------------------------------------
    // Menu
    // ------------------------------------------------------------
    function buildTabs() {
        if (!el.vehicleTabs) return;
        el.vehicleTabs.innerHTML = CATEGORIES.map(function (c) {
            return '<button type="button" class="game-tab' + (c.key === state.filter ? ' active' : '') +
                '" data-cat="' + c.key + '" role="tab">' + c.label + '</button>';
        }).join('');
        el.vehicleTabs.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-cat]');
            if (!btn) return;
            state.filter = btn.dataset.cat;
            var tabs = el.vehicleTabs.querySelectorAll('[data-cat]');
            for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('active', tabs[i] === btn);
            renderVehicleGrid();
        });
    }

    function renderVehicleGrid() {
        if (!el.vehicleGrid) return;
        var list = VEHICLES.map(function (v, i) { return { v: v, i: i }; }).filter(function (o) {
            return state.filter === 'all' || o.v.cat === state.filter;
        });

        el.vehicleGrid.innerHTML = list.map(function (o) {
            var meta = CATEGORY_META[o.v.cat];
            var selected = o.i === state.vehicleIndex ? ' is-selected' : '';
            return '<button type="button" class="vehicle-card' + selected + '" data-index="' + o.i + '">' +
                '<span class="vehicle-card__badge"><i class="fas fa-check"></i></span>' +
                '<span class="vehicle-card__thumb">' +
                '<i class="fas fa-' + meta.icon + '"></i>' +
                '<img src="' + o.v.image + '" alt="' + o.v.name + '" loading="lazy">' +
                '</span>' +
                '<span class="vehicle-card__name">' + o.v.name + '</span>' +
                '<span class="vehicle-card__type">' + meta.label + '</span>' +
                '</button>';
        }).join('');

        var imgs = el.vehicleGrid.querySelectorAll('img');
        for (var i = 0; i < imgs.length; i++) {
            imgs[i].addEventListener('error', function () { this.style.display = 'none'; });
        }

        if (!el.vehicleGrid.dataset.bound) {
            el.vehicleGrid.dataset.bound = '1';
            el.vehicleGrid.addEventListener('click', function (e) {
                var card = e.target.closest('[data-index]');
                if (!card) return;
                selectVehicle(parseInt(card.dataset.index, 10));
            });
        }
    }

    function selectVehicle(index) {
        state.vehicleIndex = index;
        var cards = el.vehicleGrid.querySelectorAll('[data-index]');
        for (var i = 0; i < cards.length; i++) {
            cards[i].classList.toggle('is-selected', parseInt(cards[i].dataset.index, 10) === index);
        }
        updateSelectedLabel();
    }

    function buildEnvironments() {
        if (!el.environmentGrid) return;
        el.environmentGrid.innerHTML = ENVIRONMENTS.map(function (env) {
            return '<button type="button" class="environment-card environment-card--' + env.cls +
                (env.key === state.envKey ? ' is-selected' : '') + '" data-env="' + env.key + '">' +
                '<span class="environment-card__icon"><i class="fas fa-' + env.icon + '"></i></span>' +
                '<span class="environment-card__title">' + env.name + '</span>' +
                '<span class="environment-card__desc">' + env.desc + '</span>' +
                '</button>';
        }).join('');

        el.environmentGrid.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-env]');
            if (!btn) return;
            selectEnvironment(btn.dataset.env);
        });
    }

    function selectEnvironment(key) {
        state.envKey = key;
        var cards = el.environmentGrid.querySelectorAll('[data-env]');
        for (var i = 0; i < cards.length; i++) {
            cards[i].classList.toggle('is-selected', cards[i].dataset.env === key);
        }
        if (state.mode === 'menu') {
            state.world = getWorld(key);
            setDemoCamera();
        }
        updateSelectedLabel();
    }

    function updateSelectedLabel() {
        if (!el.selectedLabel) return;
        var v = VEHICLES[state.vehicleIndex];
        var env = null;
        for (var i = 0; i < ENVIRONMENTS.length; i++) {
            if (ENVIRONMENTS[i].key === state.envKey) env = ENVIRONMENTS[i];
        }
        el.selectedLabel.textContent = v.name + ' · ' + (env ? env.name : '');
    }

    // ------------------------------------------------------------
    // Game lifecycle
    // ------------------------------------------------------------
    function setDemoCamera() {
        var w = state.world;
        state.cam.x = w.start.x;
        state.cam.y = w.start.y;
        state.cam.zoom = view.w < 700 ? 1.0 : 1.12;
    }

    function baseZoom() {
        return view.w < 700 ? 1.02 : 1.18;
    }

    function startGame() {
        ensureAudio();
        state.world = getWorld(state.envKey);
        state.mode = 'playing';
        state.elapsed = 0;
        state.flags = 0;
        state.dustAcc = 0;
        particles.length = 0;

        var v = VEHICLES[state.vehicleIndex];
        var meta = CATEGORY_META[v.cat];
        state.car = {
            x: state.world.start.x,
            y: state.world.start.y,
            angle: state.world.start.angle,
            vx: 0, vy: 0, vf: 0,
            boost: 0, wheelSpin: 0,
            meta: meta,
            vehicle: v
        };

        state.cam.x = state.car.x;
        state.cam.y = state.car.y;
        state.cam.zoom = baseZoom();

        respawnCheckpoint(state.world);

        el.menu.hidden = true;
        el.pause.hidden = true;
        el.hud.hidden = false;
        el.shell.classList.add('is-playing');
        if (isTouch) {
            document.body.classList.add('touch-enabled');
            el.touch.hidden = false;
        }

        el.hudVehicle.textContent = v.name;
        el.hudEnv.textContent = state.world.name;
        updateHud(true);
        updateSoundButton();
    }

    function resetCar() {
        if (!state.car || !state.world) return;
        state.car.x = state.world.start.x;
        state.car.y = state.world.start.y;
        state.car.angle = state.world.start.angle;
        state.car.vx = 0;
        state.car.vy = 0;
        state.car.vf = 0;
        state.car.boost = 0;
        state.cam.x = state.car.x;
        state.cam.y = state.car.y;
    }

    function pauseGame() {
        if (state.mode !== 'playing') return;
        state.mode = 'paused';
        el.pause.hidden = false;
        updateAudio(0, false);
    }

    function resumeGame() {
        if (state.mode !== 'paused') return;
        state.mode = 'playing';
        el.pause.hidden = true;
        ensureAudio();
    }

    function returnToMenu() {
        state.mode = 'menu';
        el.pause.hidden = true;
        el.hud.hidden = true;
        el.menu.hidden = false;
        el.touch.hidden = true;
        el.shell.classList.remove('is-playing');
        updateAudio(0, false);
        state.world = getWorld(state.envKey);
        setDemoCamera();
        state.demoT = 0;
    }

    function togglePause() {
        if (state.mode === 'playing') pauseGame();
        else if (state.mode === 'paused') resumeGame();
    }

    // ------------------------------------------------------------
    // Physics / update
    // ------------------------------------------------------------
    function readInput() {
        var steer = 0;
        if (keys['a'] || keys['arrowleft'] || touch.left) steer -= 1;
        if (keys['d'] || keys['arrowright'] || touch.right) steer += 1;
        return {
            gas: !!(keys['w'] || keys['arrowup'] || touch.gas),
            brake: !!(keys['s'] || keys['arrowdown'] || touch.brake),
            steer: steer,
            hand: !!(keys[' '] || touch.hand)
        };
    }

    function update(dt) {
        var car = state.car;
        if (!car) return;
        var world = state.world;
        var meta = car.meta;
        var input = readInput();

        var maxBase = meta.speedKmh * PX_PER_KMH;
        var ground = surfaceAt(world, car.x, car.y);
        var maxSpeed = maxBase * groundMultiplier(meta, ground);

        var f = { x: Math.cos(car.angle), y: Math.sin(car.angle) };
        var r = { x: -f.y, y: f.x };
        var vf = car.vx * f.x + car.vy * f.y;
        var vl = car.vx * r.x + car.vy * r.y;

        var engine = maxBase * meta.accel;

        if (input.gas) vf += engine * dt;
        if (input.brake) {
            if (vf > 12) vf -= maxSpeed * 3.0 * dt;
            else vf -= engine * 0.75 * dt;
        }
        if (!input.gas && !input.brake) {
            var coast = maxSpeed * 0.62 * dt;
            if (Math.abs(vf) <= coast) vf = 0;
            else vf -= Math.sign(vf) * coast;
        }
        if (input.hand) {
            var hb = maxSpeed * 1.5 * dt;
            if (Math.abs(vf) <= hb) vf = 0;
            else vf -= Math.sign(vf) * hb;
        }

        if (car.boost > 0) {
            vf += engine * 1.1 * dt;
            car.boost -= dt;
        }

        vf = clamp(vf, -maxSpeed * 0.3, maxSpeed * (car.boost > 0 ? 1.5 : 1));

        if (Math.abs(vf) > 3) {
            var ratio = clamp(Math.abs(vf) / maxBase, 0, 1);
            var steerRate = meta.turn * (0.55 + 0.45 * (1 - ratio));
            var authority = clamp(Math.abs(vf) / (maxBase * 0.16), 0, 1);
            car.angle += input.steer * steerRate * dt * Math.sign(vf) * authority;
        }

        var gripRate = 6.4 * meta.grip;
        if (input.hand) gripRate *= 0.16;
        if (ground.speed < 0.85) gripRate *= 0.78;
        vl *= Math.exp(-gripRate * dt);

        f = { x: Math.cos(car.angle), y: Math.sin(car.angle) };
        r = { x: -f.y, y: f.x };
        car.vx = f.x * vf + r.x * vl;
        car.vy = f.y * vf + r.y * vl;
        car.vf = vf;

        car.x += car.vx * dt;
        car.y += car.vy * dt;

        var margin = 34;
        if (car.x < margin) { car.x = margin; car.vx = Math.abs(car.vx) * 0.3; }
        if (car.x > world.size - margin) { car.x = world.size - margin; car.vx = -Math.abs(car.vx) * 0.3; }
        if (car.y < margin) { car.y = margin; car.vy = Math.abs(car.vy) * 0.3; }
        if (car.y > world.size - margin) { car.y = world.size - margin; car.vy = -Math.abs(car.vy) * 0.3; }

        resolveCollisions(car, world);

        for (var p = 0; p < world.pads.length; p++) {
            var pad = world.pads[p];
            var dx = car.x - pad.x, dy = car.y - pad.y;
            var ca = Math.cos(pad.angle), sa = Math.sin(pad.angle);
            var lx = dx * ca + dy * sa;
            var ly = -dx * sa + dy * ca;
            if (Math.abs(lx) < pad.w / 2 && Math.abs(ly) < pad.h / 2) {
                car.boost = Math.max(car.boost, 0.85);
                if (Math.random() < 0.5) spawnSpark(car, '#ffd166');
            }
        }

        var cp = world.checkpoint;
        if (cp && Math.hypot(car.x - cp.x, car.y - cp.y) < 58 + CAR_R) {
            state.flags++;
            burst(cp.x, cp.y, '#4a9eff', 18);
            respawnCheckpoint(world);
        }

        emitDust(car, ground, vf, maxBase, input.hand, dt);

        var targetZoom = baseZoom() * (1 - 0.12 * clamp(Math.abs(vf) / maxBase, 0, 1));
        state.cam.zoom = lerp(state.cam.zoom, targetZoom, Math.min(1, dt * 3));
        state.cam.x = lerp(state.cam.x, car.x, Math.min(1, dt * 6));
        state.cam.y = lerp(state.cam.y, car.y, Math.min(1, dt * 6));
        clampCamera(state.cam);

        car.wheelSpin += (vf / 14) * dt;
        state.elapsed += dt;

        updateAudio(clamp(Math.abs(vf) / maxBase, 0, 1), true);
        updateHud(false);
    }

    function resolveCollisions(car, world) {
        var solids = world.solids;
        for (var i = 0; i < solids.length; i++) {
            var o = solids[i];
            var dx, dy, d, min, nx, ny, vn;
            if (o.shape === 'rect') {
                var hw = o.w / 2, hh = o.h / 2;
                var nearX = clamp(car.x, o.x - hw, o.x + hw);
                var nearY = clamp(car.y, o.y - hh, o.y + hh);
                dx = car.x - nearX;
                dy = car.y - nearY;
                d = Math.hypot(dx, dy);
                min = CAR_R;
                if (d >= min) continue;
                if (d < 0.0001) {
                    dx = car.x - o.x; dy = car.y - o.y;
                    d = Math.hypot(dx, dy) || 1;
                }
                nx = dx / d; ny = dy / d;
                car.x += nx * (min - d);
                car.y += ny * (min - d);
                vn = car.vx * nx + car.vy * ny;
                if (vn < 0) {
                    car.vx -= vn * nx * 1.3;
                    car.vy -= vn * ny * 1.3;
                }
                car.vx *= 0.85;
                car.vy *= 0.85;
            } else {
                dx = car.x - o.x;
                dy = car.y - o.y;
                d = Math.hypot(dx, dy);
                min = CAR_R + o.r;
                if (d >= min) continue;
                if (d < 0.0001) { dx = 1; dy = 0; d = 1; }
                nx = dx / d; ny = dy / d;
                car.x += nx * (min - d);
                car.y += ny * (min - d);
                vn = car.vx * nx + car.vy * ny;
                if (vn < 0) {
                    car.vx -= vn * nx * 1.3;
                    car.vy -= vn * ny * 1.3;
                }
                car.vx *= 0.87;
                car.vy *= 0.87;
            }
        }
    }

    function clampCamera(cam) {
        var halfW = view.w / 2 / cam.zoom;
        var halfH = view.h / 2 / cam.zoom;
        var w = state.world ? state.world.size : WORLD_SIZE;
        if (w > halfW * 2) cam.x = clamp(cam.x, halfW, w - halfW);
        else cam.x = w / 2;
        if (w > halfH * 2) cam.y = clamp(cam.y, halfH, w - halfH);
        else cam.y = w / 2;
    }

    // ------------------------------------------------------------
    // Particles
    // ------------------------------------------------------------
    function spawnParticle(p) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        particles.push(p);
    }

    function emitDust(car, ground, vf, maxBase, hand, dt) {
        var speedRatio = clamp(Math.abs(vf) / maxBase, 0, 1);
        var rate = 0;
        if (ground.speed < 0.9 && speedRatio > 0.12) rate += 20 * speedRatio;
        if (hand && speedRatio > 0.15) rate += 30;
        if (ground.name === 'water' && speedRatio > 0.1) rate += 26;
        if (car.boost > 0) rate += 26;
        if (rate <= 0) return;

        state.dustAcc += rate * dt;
        while (state.dustAcc >= 1) {
            state.dustAcc -= 1;
            var back = 18 + Math.random() * 12;
            var fx = Math.cos(car.angle), fy = Math.sin(car.angle);
            var px = car.x - fx * back + (Math.random() - 0.5) * 14;
            var py = car.y - fy * back + (Math.random() - 0.5) * 14;
            var color;
            if (car.boost > 0 && Math.random() < 0.6) color = '#ffd166';
            else if (hand) color = 'rgb(190,196,204)';
            else if (ground.name === 'water') color = 'rgb(180,225,245)';
            else color = 'rgb(' + ground.rgb[0] + ',' + (ground.rgb[1] + 18) + ',' + ground.rgb[2] + ')';

            spawnParticle({
                x: px, y: py,
                vx: -fx * 40 + (Math.random() - 0.5) * 60,
                vy: -fy * 40 + (Math.random() - 0.5) * 60,
                life: 0, max: 0.5 + Math.random() * 0.5,
                size: 3 + Math.random() * 5,
                color: color,
                grow: 22 + Math.random() * 20
            });
        }
    }

    function spawnSpark(car, color) {
        spawnParticle({
            x: car.x + (Math.random() - 0.5) * 20,
            y: car.y + (Math.random() - 0.5) * 20,
            vx: (Math.random() - 0.5) * 160,
            vy: (Math.random() - 0.5) * 160,
            life: 0, max: 0.35 + Math.random() * 0.3,
            size: 2 + Math.random() * 2.5,
            color: color,
            grow: 0
        });
    }

    function burst(x, y, color, count) {
        for (var i = 0; i < count; i++) {
            var a = Math.random() * TAU;
            var sp = 60 + Math.random() * 180;
            spawnParticle({
                x: x, y: y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                life: 0, max: 0.5 + Math.random() * 0.5,
                size: 2 + Math.random() * 3,
                color: color,
                grow: 0
            });
        }
    }

    function updateParticles(dt) {
        for (var i = particles.length - 1; i >= 0; i--) {
            var p = particles[i];
            p.life += dt;
            if (p.life >= p.max) {
                particles.splice(i, 1);
                continue;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 1 - dt * 2.4;
            p.vy *= 1 - dt * 2.4;
            if (p.grow) p.size += p.grow * dt;
        }
    }

    // ------------------------------------------------------------
    // Rendering helpers
    // ------------------------------------------------------------
    function drawTiles(world, cam, zoom) {
        var halfW = view.w / 2 / zoom;
        var halfH = view.h / 2 / zoom;
        var c0 = Math.max(0, Math.floor((cam.x - halfW) / TILE));
        var c1 = Math.min(world.cols - 1, Math.floor((cam.x + halfW) / TILE));
        var r0 = Math.max(0, Math.floor((cam.y - halfH) / TILE));
        var r1 = Math.min(world.rows - 1, Math.floor((cam.y + halfH) / TILE));

        for (var r = r0; r <= r1; r++) {
            for (var c = c0; c <= c1; c++) {
                var idx = r * world.cols + c;
                var s = world.surface[idx];
                var px = c * TILE;
                var py = r * TILE;
                ctx.fillStyle = world.tileColors[idx];
                ctx.fillRect(px - 0.5, py - 0.5, TILE + 1, TILE + 1);

                var n = tileNoise(idx);
                if (s === 0 && n > 0.86) {
                    ctx.fillStyle = 'rgba(20,54,22,0.35)';
                    ctx.fillRect(px + TILE * 0.3, py + TILE * 0.45, 5, 9);
                } else if (s === 2 && n > 0.9) {
                    ctx.fillStyle = 'rgba(90,66,40,0.5)';
                    ctx.beginPath();
                    ctx.arc(px + TILE * 0.4, py + TILE * 0.6, 3.5, 0, TAU);
                    ctx.fill();
                } else if (s === 7 && n > 0.7) {
                    ctx.strokeStyle = 'rgba(200,235,255,0.18)';
                    ctx.lineWidth = 2;
                    var off = Math.sin(state.time * 1.4 + idx) * 5;
                    ctx.beginPath();
                    ctx.moveTo(px + 12, py + 28 + off);
                    ctx.lineTo(px + 48, py + 26 + off);
                    ctx.stroke();
                }
            }
        }
    }

    function drawRoadLines(world, cam, zoom) {
        if (!world.roadLines.length) return;
        var halfW = view.w / 2 / zoom;
        var halfH = view.h / 2 / zoom;
        ctx.save();
        ctx.setLineDash([34, 34]);
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(228,226,196,0.42)';
        ctx.beginPath();
        for (var i = 0; i < world.roadLines.length; i++) {
            var l = world.roadLines[i];
            if (l.horizontal) {
                if (l.y1 < cam.y - halfH - 10 || l.y1 > cam.y + halfH + 10) continue;
                ctx.moveTo(cam.x - halfW - 100, l.y1);
                ctx.lineTo(cam.x + halfW + 100, l.y1);
            } else {
                if (l.x1 < cam.x - halfW - 10 || l.x1 > cam.x + halfW + 10) continue;
                ctx.moveTo(l.x1, cam.y - halfH - 100);
                ctx.lineTo(l.x1, cam.y + halfH + 100);
            }
        }
        ctx.stroke();
        ctx.restore();
    }

    function drawObject(o) {
        switch (o.kind) {
            case 'tree': drawTree(o); break;
            case 'bush': drawBush(o); break;
            case 'rock': drawRock(o); break;
            case 'hay': drawHay(o); break;
            case 'fence': drawFence(o); break;
            case 'building': drawBuilding(o); break;
            case 'car': drawParkedCar(o); break;
            case 'cone': drawCone(o); break;
            case 'flag': drawFlag(o); break;
            case 'lamp': drawLamp(o); break;
            case 'log': drawLog(o); break;
        }
    }

    function drawTree(o) {
        ctx.fillStyle = 'rgba(0,0,0,0.26)';
        ctx.beginPath();
        ctx.ellipse(o.x + o.r * 0.28, o.y + o.r * 0.34, o.r * 0.92, o.r * 0.68, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = o.deep;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = o.mid;
        ctx.beginPath();
        ctx.arc(o.x - o.r * 0.16, o.y - o.r * 0.18, o.r * 0.72, 0, TAU);
        ctx.fill();
        ctx.fillStyle = o.light;
        ctx.beginPath();
        ctx.arc(o.x - o.r * 0.32, o.y - o.r * 0.36, o.r * 0.34, 0, TAU);
        ctx.fill();
    }

    function drawBush(o) {
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath();
        ctx.ellipse(o.x + 4, o.y + 5, o.r, o.r * 0.7, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#3d7a3c';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#4f9349';
        ctx.beginPath();
        ctx.arc(o.x - o.r * 0.3, o.y - o.r * 0.3, o.r * 0.55, 0, TAU);
        ctx.fill();
    }

    function drawRock(o) {
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(o.x + 4, o.y + 5, o.r, o.r * 0.7, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#7d838c';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#9aa0a8';
        ctx.beginPath();
        ctx.arc(o.x - o.r * 0.25, o.y - o.r * 0.25, o.r * 0.55, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#6a7078';
        ctx.beginPath();
        ctx.arc(o.x + o.r * 0.3, o.y + o.r * 0.2, o.r * 0.32, 0, TAU);
        ctx.fill();
    }

    function drawHay(o) {
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(o.x + 4, o.y + 6, o.r, o.r * 0.65, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = o.shade > 0.5 ? '#d9b45c' : '#c9a24a';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = 'rgba(120,88,32,0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r * 0.62, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r * 0.3, 0, TAU);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,240,190,0.5)';
        ctx.beginPath();
        ctx.arc(o.x - o.r * 0.3, o.y - o.r * 0.34, o.r * 0.22, 0, TAU);
        ctx.fill();
    }

    function drawFence(o) {
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(o.angle);
        ctx.strokeStyle = '#6b4a2b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-o.len / 2, 0);
        ctx.lineTo(o.len / 2, 0);
        ctx.stroke();
        ctx.fillStyle = '#4e341d';
        ctx.fillRect(-o.len / 2 - 3, -5, 6, 10);
        ctx.fillRect(o.len / 2 - 3, -5, 6, 10);
        ctx.restore();
    }

    function drawBuilding(o) {
        var x = o.x - o.w / 2;
        var y = o.y - o.h / 2;
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(x + 10, y + 13, o.w, o.h);
        ctx.fillStyle = o.color;
        roundRectPath(ctx, x, y, o.w, o.h, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 2;
        ctx.stroke();

        var inset = 12;
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        roundRectPath(ctx, x + inset, y + inset, o.w - inset * 2, o.h - inset * 2, 4);
        ctx.fill();

        var cols = Math.max(2, Math.floor(o.w / 44));
        var rows = Math.max(2, Math.floor(o.h / 44));
        var cw = (o.w - inset * 2) / cols;
        var ch = (o.h - inset * 2) / rows;
        for (var i = 0; i < cols; i++) {
            for (var j = 0; j < rows; j++) {
                var lit = tileNoise(Math.floor(o.seed * 9999) + i * 31 + j * 17 + 3) > 0.55;
                ctx.fillStyle = lit ? 'rgba(255,215,140,0.55)' : 'rgba(120,150,180,0.28)';
                ctx.fillRect(
                    x + inset + i * cw + cw * 0.22,
                    y + inset + j * ch + ch * 0.22,
                    cw * 0.56, ch * 0.42
                );
            }
        }
    }

    function drawParkedCar(o) {
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(o.angle);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        roundRectPath(ctx, -o.w / 2 + 3, -o.h / 2 + 5, o.w, o.h, 7);
        ctx.fill();
        ctx.fillStyle = o.color;
        roundRectPath(ctx, -o.w / 2, -o.h / 2, o.w, o.h, 7);
        ctx.fill();
        ctx.fillStyle = 'rgba(20,26,34,0.62)';
        roundRectPath(ctx, -o.w * 0.16, -o.h / 2 + 4, o.w * 0.34, o.h - 8, 4);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fillRect(o.w / 2 - 10, -o.h / 2 + 5, 4, o.h - 10);
        ctx.fillRect(-o.w / 2 + 6, -o.h / 2 + 5, 4, o.h - 10);
        ctx.restore();
    }

    function drawCone(o) {
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(o.x + 2, o.y + 3, o.r, o.r * 0.6, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#e8622d';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r * 0.6, 0, TAU);
        ctx.stroke();
    }

    function drawFlag(o) {
        var wave = Math.sin(state.time * 2.4 + o.seed * 10) * 4;
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath();
        ctx.ellipse(o.x + 5, o.y + 6, 10, 5, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#d9dde4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(o.x, o.y - 34);
        ctx.stroke();
        ctx.fillStyle = o.seed > 0.5 ? '#ff5252' : '#4a9eff';
        ctx.beginPath();
        ctx.moveTo(o.x + 1, o.y - 34);
        ctx.lineTo(o.x + 24, o.y - 29 + wave);
        ctx.lineTo(o.x + 1, o.y - 22);
        ctx.closePath();
        ctx.fill();
    }

    function drawLamp(o) {
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(o.x + 3, o.y + 4, o.r + 3, o.r, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#5b636e';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,214,120,0.32)';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r + 9, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#ffe6a8';
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r * 0.5, 0, TAU);
        ctx.fill();
    }

    function drawLog(o) {
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(o.angle);
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        roundRectPath(ctx, -o.w / 2 + 3, -o.h / 2 + 5, o.w, o.h, 8);
        ctx.fill();
        ctx.fillStyle = '#7a5330';
        roundRectPath(ctx, -o.w / 2, -o.h / 2, o.w, o.h, 8);
        ctx.fill();
        ctx.fillStyle = '#946a3f';
        roundRectPath(ctx, -o.w / 2 + 5, -o.h / 2 + 3, o.w - 10, o.h - 10, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(60,38,18,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-o.w * 0.2, -o.h * 0.2);
        ctx.lineTo(o.w * 0.25, o.h * 0.1);
        ctx.moveTo(-o.w * 0.05, o.h * 0.25);
        ctx.lineTo(o.w * 0.3, -o.h * 0.15);
        ctx.stroke();
        ctx.restore();
    }

    function drawPads(world) {
        for (var i = 0; i < world.pads.length; i++) {
            var pad = world.pads[i];
            ctx.save();
            ctx.translate(pad.x, pad.y);
            ctx.rotate(pad.angle);
            var pulse = 0.5 + 0.5 * Math.sin(state.time * 4 + i);
            ctx.fillStyle = 'rgba(255,190,80,' + (0.13 + pulse * 0.12) + ')';
            roundRectPath(ctx, -pad.w / 2, -pad.h / 2, pad.w, pad.h, 14);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,208,120,' + (0.5 + pulse * 0.4) + ')';
            ctx.lineWidth = 3;
            roundRectPath(ctx, -pad.w / 2, -pad.h / 2, pad.w, pad.h, 14);
            ctx.stroke();

            var phase = (state.time * 1.6) % 1;
            for (var k = 0; k < 3; k++) {
                var t = (phase + k / 3) % 1;
                var cx = -pad.w / 2 + t * pad.w;
                ctx.strokeStyle = 'rgba(255,232,170,' + (0.75 * (1 - Math.abs(t - 0.5) * 1.2)) + ')';
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.moveTo(cx - 12, -pad.h * 0.24);
                ctx.lineTo(cx + 4, 0);
                ctx.lineTo(cx - 12, pad.h * 0.24);
                ctx.stroke();
            }
            ctx.restore();
        }
    }

    function drawCheckpoint(world) {
        var cp = world.checkpoint;
        if (!cp) return;
        var pulse = 0.5 + 0.5 * Math.sin(state.time * 4);
        ctx.save();
        ctx.translate(cp.x, cp.y);
        ctx.strokeStyle = 'rgba(74,158,255,' + (0.35 + pulse * 0.35) + ')';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, 52, 0, TAU);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(0,212,255,' + (0.3 + pulse * 0.45) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, TAU);
        ctx.stroke();

        ctx.strokeStyle = '#e8f3ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-2, -10);
        ctx.lineTo(-2, -54);
        ctx.stroke();
        ctx.fillStyle = '#4a9eff';
        ctx.beginPath();
        ctx.moveTo(0, -54);
        ctx.lineTo(30, -47 + pulse * 2);
        ctx.lineTo(0, -34);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawWheel(x, y, r, spin) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = '#12161b';
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#333b44';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.82, 0, TAU);
        ctx.stroke();
        ctx.rotate(spin);
        ctx.strokeStyle = '#4a545f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-r * 0.72, 0);
        ctx.lineTo(r * 0.72, 0);
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(0, r * 0.72);
        ctx.stroke();
        ctx.restore();
    }

    function drawVehicle(car) {
        var meta = car.meta;
        var spin = car.wheelSpin;
        ctx.save();
        ctx.translate(car.x, car.y);
        ctx.rotate(car.angle);

        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(2, 5, 31, 15, 0, 0, TAU);
        ctx.fill();

        var color = meta.color;

        if (meta.sprite === 'bike') {
            drawWheel(-24, 0, 10, spin);
            drawWheel(24, 0, 10, spin);
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(-20, 0);
            ctx.lineTo(20, 0);
            ctx.stroke();
            ctx.strokeStyle = '#20262e';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-8, -10);
            ctx.lineTo(12, 10);
            ctx.moveTo(-8, 10);
            ctx.lineTo(12, -10);
            ctx.stroke();
            ctx.strokeStyle = '#cfd8e3';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(24, -9);
            ctx.lineTo(24, 9);
            ctx.stroke();
            ctx.fillStyle = '#eef3fa';
            ctx.beginPath();
            ctx.arc(-1, 0, 6, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#243040';
            ctx.beginPath();
            ctx.arc(-1, 0, 3.4, 0, TAU);
            ctx.fill();
        } else if (meta.sprite === 'moto') {
            drawWheel(-28, 0, 13, spin);
            drawWheel(28, 0, 13, spin);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(-22, -11);
            ctx.lineTo(12, -13);
            ctx.lineTo(26, -5);
            ctx.lineTo(27, 4);
            ctx.lineTo(12, 13);
            ctx.lineTo(-22, 11);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = 'rgba(0,0,0,0.25)';
            ctx.beginPath();
            ctx.moveTo(-18, 4);
            ctx.lineTo(20, 6);
            ctx.lineTo(16, 11);
            ctx.lineTo(-18, 9);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#eef3fa';
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#1f2833';
            ctx.beginPath();
            ctx.arc(2, 0, 4, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#cfd8e3';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(16, -10);
            ctx.lineTo(16, 10);
            ctx.stroke();
        } else {
            drawWheel(-22, 0, 8, spin);
            drawWheel(22, 0, 8, spin);
            ctx.fillStyle = '#353c45';
            roundRectPath(ctx, -18, -6, 34, 12, 5);
            ctx.fill();
            ctx.fillStyle = color;
            ctx.fillRect(-16, -3, 30, 6);
            ctx.strokeStyle = '#cfd8e3';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(22, -10);
            ctx.lineTo(22, 10);
            ctx.stroke();
            ctx.fillStyle = '#eef3fa';
            ctx.beginPath();
            ctx.arc(-8, 0, 5, 0, TAU);
            ctx.fill();
        }

        ctx.restore();
    }

    function drawParticles() {
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            var age = p.life / p.max;
            ctx.globalAlpha = Math.max(0, 1 - age);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, TAU);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    // ------------------------------------------------------------
    // Render scene / HUD
    // ------------------------------------------------------------
    function render() {
        if (!ctx) return;
        ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
        ctx.clearRect(0, 0, view.w, view.h);
        ctx.fillStyle = '#0a1018';
        ctx.fillRect(0, 0, view.w, view.h);

        var world = state.world;
        if (!world) return;

        var cam = state.cam;
        var zoom = cam.zoom;
        var halfW = view.w / 2 / zoom;
        var halfH = view.h / 2 / zoom;

        ctx.save();
        ctx.translate(view.w / 2, view.h / 2);
        ctx.scale(zoom, zoom);
        ctx.translate(-cam.x, -cam.y);

        drawTiles(world, cam, zoom);
        drawRoadLines(world, cam, zoom);
        drawPads(world);
        drawCheckpoint(world);

        var visible = [];
        for (var i = 0; i < world.objects.length; i++) {
            var o = world.objects[i];
            if (o.x < cam.x - halfW - o.cull || o.x > cam.x + halfW + o.cull) continue;
            if (o.y < cam.y - halfH - o.cull || o.y > cam.y + halfH + o.cull) continue;
            visible.push(o);
        }
        visible.sort(function (a, b) { return a.y - b.y; });
        for (var k = 0; k < visible.length; k++) drawObject(visible[k]);

        if (state.mode !== 'menu' && state.car) {
            drawParticles();
            drawVehicle(state.car);
        }

        ctx.restore();

        if (state.mode !== 'menu') drawMinimap();
    }

    function drawMinimap() {
        if (!miniCtx || !state.world) return;
        miniCtx.clearRect(0, 0, 150, 150);
        miniCtx.drawImage(state.world.minimapCanvas, 0, 0);

        var s = 150 / state.world.size;
        var cp = state.world.checkpoint;
        if (cp) {
            miniCtx.fillStyle = '#ffd166';
            miniCtx.beginPath();
            miniCtx.arc(cp.x * s, cp.y * s, 3.4, 0, TAU);
            miniCtx.fill();
        }

        var car = state.car;
        if (car) {
            miniCtx.save();
            miniCtx.translate(car.x * s, car.y * s);
            miniCtx.rotate(car.angle);
            miniCtx.fillStyle = '#4a9eff';
            miniCtx.strokeStyle = 'rgba(0,0,0,0.6)';
            miniCtx.lineWidth = 1.5;
            miniCtx.beginPath();
            miniCtx.moveTo(6, 0);
            miniCtx.lineTo(-4, -4.5);
            miniCtx.lineTo(-4, 4.5);
            miniCtx.closePath();
            miniCtx.fill();
            miniCtx.stroke();
            miniCtx.restore();
        }
    }

    function updateHud(force) {
        if (!state.car) return;
        var car = state.car;
        var kmh = Math.round(Math.abs(car.vf || 0) / PX_PER_KMH);
        var ratio = clamp(Math.abs(car.vf || 0) / (car.meta.speedKmh * PX_PER_KMH), 0, 1);
        if (el.hudSpeed) el.hudSpeed.textContent = kmh;
        if (el.hudSpeedBar) el.hudSpeedBar.style.width = (ratio * 100).toFixed(1) + '%';
        if (el.hudFlags) el.hudFlags.textContent = state.flags;

        var total = Math.floor(state.elapsed);
        var mm = Math.floor(total / 60);
        var ss = total % 60;
        if (el.hudTimer) {
            el.hudTimer.textContent = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
        }
    }

    // ------------------------------------------------------------
    // Input
    // ------------------------------------------------------------
    function onKeyDown(e) {
        var k = e.key.toLowerCase();
        keys[k] = true;
        if (e.key === ' ' || e.key.indexOf('Arrow') === 0) e.preventDefault();
        if (k === 'escape') togglePause();
        else if (k === 'r') resetCar();
        else if (k === 'm') toggleSound();
    }

    function onKeyUp(e) {
        keys[e.key.toLowerCase()] = false;
    }

    function initTouchControls() {
        if (!el.touch) return;
        var buttons = el.touch.querySelectorAll('[data-control]');
        for (var i = 0; i < buttons.length; i++) {
            (function (btn) {
                var control = btn.dataset.control;
                function press(e) {
                    e.preventDefault();
                    touch[control] = true;
                    btn.classList.add('is-pressed');
                    if (btn.setPointerCapture && e.pointerId !== undefined) {
                        try { btn.setPointerCapture(e.pointerId); } catch (err) { }
                    }
                }
                function release(e) {
                    if (e) e.preventDefault();
                    touch[control] = false;
                    btn.classList.remove('is-pressed');
                }
                btn.addEventListener('pointerdown', press);
                btn.addEventListener('pointerup', release);
                btn.addEventListener('pointercancel', release);
                btn.addEventListener('pointerleave', release);
                btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
            })(buttons[i]);
        }
    }

    function initNav() {
        if (!el.navToggle || !el.navMenu) return;
        el.navToggle.addEventListener('click', function () {
            el.navToggle.classList.toggle('active');
            el.navMenu.classList.toggle('active');
        });
    }

    // ------------------------------------------------------------
    // Loop & setup
    // ------------------------------------------------------------
    function updateDemo(dt) {
        if (!state.world) return;
        state.demoT += dt;
        var t = state.demoT;
        state.cam.x = state.world.start.x + Math.sin(t * 0.25) * 220;
        state.cam.y = state.world.start.y + Math.cos(t * 0.19) * 160;
        state.cam.zoom = (view.w < 700 ? 1.0 : 1.12) + Math.sin(t * 0.3) * 0.03;
        clampCamera(state.cam);
    }

    function frame(ts) {
        var now = ts / 1000;
        var dt = now - state.lastTime;
        if (!isFinite(dt) || dt <= 0) dt = 0.016;
        if (dt > 0.05) dt = 0.05;
        state.lastTime = now;
        state.time += dt;

        if (state.mode === 'playing') {
            update(dt);
            updateParticles(dt);
        } else if (state.mode === 'menu') {
            updateDemo(dt);
        }

        render();
        requestAnimationFrame(frame);
    }

    function resize() {
        if (!el.shell || !canvas) return;
        var rect = el.shell.getBoundingClientRect();
        view.w = Math.max(320, Math.round(rect.width));
        view.h = Math.max(320, Math.round(rect.height));
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        view.dpr = dpr;
        canvas.width = Math.round(view.w * dpr);
        canvas.height = Math.round(view.h * dpr);
    }

    function init() {
        cacheDom();
        canvas = document.getElementById('gameCanvas');
        if (!canvas) return;
        ctx = canvas.getContext('2d');
        miniCanvas = document.getElementById('minimap');
        if (miniCanvas) miniCtx = miniCanvas.getContext('2d');

        resize();
        window.addEventListener('resize', resize);

        state.world = getWorld(state.envKey);
        setDemoCamera();

        buildTabs();
        renderVehicleGrid();
        buildEnvironments();
        updateSelectedLabel();
        updateSoundButton();

        if (el.startBtn) el.startBtn.addEventListener('click', startGame);
        if (el.soundBtn) el.soundBtn.addEventListener('click', toggleSound);
        if (el.pauseBtn) el.pauseBtn.addEventListener('click', pauseGame);
        if (el.menuBtn) el.menuBtn.addEventListener('click', returnToMenu);
        if (el.resumeBtn) el.resumeBtn.addEventListener('click', resumeGame);
        if (el.pauseMenuBtn) el.pauseMenuBtn.addEventListener('click', returnToMenu);

        initNav();
        initTouchControls();

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);
        window.addEventListener('blur', function () {
            keys = {};
            touch.gas = touch.brake = touch.left = touch.right = touch.hand = false;
            if (state.mode === 'playing') pauseGame();
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden && state.mode === 'playing') pauseGame();
        });

        state.lastTime = performance.now() / 1000;
        requestAnimationFrame(frame);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
