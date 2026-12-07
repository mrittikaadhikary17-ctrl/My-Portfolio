(() => {
    if (window.__contactOwlAnimationInitialized) return;
    window.__contactOwlAnimationInitialized = true;

    const THREE = window.THREE;

    if (!THREE) {
        console.error('[Contact Owl] Three.js is not loaded.');
        window.playContactOwlAnimation = () => Promise.resolve();
        return;
    }

    const canvas = document.createElement('canvas');
    canvas.id = 'contact-owl-flight';
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
        position: 'fixed',
        inset: '0',
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
        zIndex: '120'
    });
    document.body.appendChild(canvas);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let camera;
    let owl;
    let head;
    let wings;
    let width = 0;
    let height = 0;
    let owlScale = 48;
    let flightToken = 0;

    try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (error) {
        console.error('[Contact Owl] WebGL is not available.', error);
        canvas.remove();
        window.playContactOwlAnimation = () => Promise.resolve();
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2ee, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
    keyLight.position.set(-3, 4, 6);
    scene.add(keyLight);

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        renderer.setSize(width, height, false);
        camera = new THREE.PerspectiveCamera(30, width / height, 10, 5000);
        camera.position.z = (height / 2) / Math.tan(15 * Math.PI / 180);
        owlScale = Math.min(
            width < 600 ? Math.max(30, Math.min(40, width * 0.09))
                : width < 1280 ? 48
                    : width < 1800 ? 55
                        : 66,
            height * 0.09
        );
    }

    resize();
    window.addEventListener('resize', resize);

    const gradientMap = new THREE.DataTexture(new Uint8Array([190, 226, 255]), 3, 1, THREE.LuminanceFormat);
    gradientMap.minFilter = THREE.NearestFilter;
    gradientMap.magFilter = THREE.NearestFilter;
    gradientMap.generateMipmaps = false;
    gradientMap.needsUpdate = true;

    function toon(color) {
        return new THREE.MeshToonMaterial({ color, gradientMap });
    }

    const white = toon(0xffffff);
    const eyeMaterial = toon(0xe3c931);
    const black = toon(0x141010);
    const beakMaterial = toon(0xc58a3a);
    const footMaterial = toon(0x8a5a2a);
    const dotMaterial = toon(0x4a3a30);
    const outlineMaterial = new THREE.MeshBasicMaterial({ color: 0x2b2420, side: THREE.BackSide });
    const sphere = new THREE.SphereGeometry(1, 40, 28);

    function part(parent, material, sx, sy, sz, x, y, z, thickness, rotation) {
        const outline = new THREE.Mesh(sphere, outlineMaterial);
        const mesh = new THREE.Mesh(sphere, material);
        outline.scale.set(sx + thickness, sy + thickness, sz + thickness);
        mesh.scale.set(sx, sy, sz);
        outline.position.set(x, y, z);
        mesh.position.set(x, y, z);
        if (rotation) {
            outline.rotation.set(rotation[0], rotation[1], rotation[2]);
            mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
        }
        parent.add(outline);
        parent.add(mesh);
        return mesh;
    }

    let seed = 5;
    function random() {
        seed = seed * 16807 % 2147483647;
        return seed / 2147483647;
    }

    function envelopeTexture() {
        const textureCanvas = document.createElement('canvas');
        textureCanvas.width = 380;
        textureCanvas.height = 260;
        const context = textureCanvas.getContext('2d');
        context.fillStyle = '#f3e7c6';
        context.fillRect(0, 0, 380, 260);
        context.strokeStyle = '#a98a50';
        context.lineWidth = 8;
        context.strokeRect(4, 4, 372, 252);
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(4, 4);
        context.lineTo(190, 140);
        context.lineTo(376, 4);
        context.stroke();
        context.beginPath();
        context.moveTo(4, 256);
        context.lineTo(150, 132);
        context.moveTo(376, 256);
        context.lineTo(230, 132);
        context.stroke();
        context.fillStyle = 'rgba(180,140,70,.2)';
        context.beginPath();
        context.moveTo(4, 4);
        context.lineTo(190, 140);
        context.lineTo(376, 4);
        context.closePath();
        context.fill();
        context.fillStyle = '#1f5e3a';
        context.font = 'italic 26px Georgia, serif';
        context.textAlign = 'center';
        context.fillText('Ms. M. Adhikary', 190, 226);
        context.fillStyle = '#8f1526';
        context.beginPath();
        context.arc(190, 138, 38, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = '#5c0b17';
        context.lineWidth = 5;
        context.beginPath();
        context.arc(190, 138, 27, 0, Math.PI * 2);
        context.stroke();
        context.fillStyle = '#5c0b17';
        context.font = 'bold 34px Georgia, serif';
        context.fillText('H', 190, 150);
        return new THREE.CanvasTexture(textureCanvas);
    }

    function wing(side) {
        const arm = new THREE.Group();
        arm.position.set(-0.05, 0.35, side * 0.95);
        part(arm, white, 0.9, 0.14, 0.6, -0.3, 0, side * 0.3, 0.07);
        const feathers = [white, toon(0xf1f3f7), toon(0xe4e8ef)];
        for (let i = 0; i < 8; i += 1) {
            part(
                arm,
                feathers[i % 3],
                0.2,
                0.06,
                0.74 - i * 0.04,
                0.1 - i * 0.17,
                i * 0.004,
                side * (0.88 - i * 0.03),
                0,
                [0, -side * i * 0.07, 0]
            );
        }
        for (let j = 0; j < 5; j += 1) {
            part(
                arm,
                feathers[(j + 1) % 3],
                0.22,
                0.06,
                0.32,
                -j * 0.22,
                0.04,
                side * 0.42,
                0,
                [0, -side * j * 0.1, 0]
            );
        }
        wings.push({ arm, side });
        return arm;
    }

    function buildOwl() {
        const group = new THREE.Group();
        wings = [];
        part(group, white, 1.2, 1.15, 1.1, 0, 0, 0, 0.07);
        for (let i = 0; i < 14; i += 1) {
            const z = (random() - 0.5) * 0.9;
            const y = -0.55 + random() * 0.55;
            const x = 1.2 * Math.sqrt(Math.max(0, 1 - (y * y) / 1.3225 - (z * z) / 1.21)) + 0.01;
            part(group, dotMaterial, 0.04, 0.06, 0.05, x, y, z, 0);
        }

        head = new THREE.Group();
        head.position.set(0.8, 0.75, 0);
        group.add(head);
        part(head, white, 1.05, 0.95, 1.1, 0, 0, 0, 0.07);

        [1, -1].forEach((side) => {
            const eye = new THREE.Group();
            eye.position.set(0.97, 0.1, side * 0.42);
            eye.rotation.y = -side * 0.35;
            head.add(eye);
            part(eye, eyeMaterial, 0.1, 0.32, 0.32, 0, 0, 0, 0.05);
            part(eye, black, 0.07, 0.22, 0.22, 0.08, 0, 0, 0);
            part(eye, toon(0xffffff), 0.05, 0.09, 0.09, 0.13, 0.1, side * 0.07, 0);
            part(eye, toon(0xffffff), 0.04, 0.04, 0.04, 0.13, -0.11, -side * 0.08, 0);
            part(head, toon(0xffb0c0), 0.08, 0.12, 0.17, 0.78, -0.28, side * 0.62, 0);
        });

        const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 20), beakMaterial);
        beak.rotation.z = -Math.PI / 2 - 0.4;
        beak.position.set(1.08, -0.2, 0);
        head.add(beak);

        const envelope = new THREE.Group();
        envelope.position.set(1.3, -0.68, 0);
        envelope.rotation.y = 1.1;
        head.add(envelope);
        const back = new THREE.Mesh(
            new THREE.PlaneGeometry(2.0, 1.4),
            new THREE.MeshBasicMaterial({ color: 0x2b2420, side: THREE.DoubleSide })
        );
        back.position.z = -0.01;
        envelope.add(back);
        envelope.add(new THREE.Mesh(
            new THREE.PlaneGeometry(1.9, 1.3),
            new THREE.MeshBasicMaterial({ map: envelopeTexture(), side: THREE.DoubleSide })
        ));
        head.userData.env = envelope;

        part(group, white, 0.6, 0.08, 0.34, -1.4, -0.1, 0, 0.07);
        part(group, white, 0.55, 0.07, 0.3, -1.35, -0.1, 0.25, 0.06, [0, 0.4, 0]);
        part(group, white, 0.55, 0.07, 0.3, -1.35, -0.1, -0.25, 0.06, [0, -0.4, 0]);
        [1, -1].forEach((side) => {
            group.add(wing(side));
            part(group, white, 0.35, 0.2, 0.17, -0.3, -0.88, side * 0.3, 0.06);
            part(group, footMaterial, 0.3, 0.09, 0.13, -0.85, -0.9, side * 0.3, 0.05);
        });
        return group;
    }

    try {
        owl = buildOwl();
        owl.traverse((object) => {
            object.frustumCulled = false;
        });
        owl.visible = false;
        scene.add(owl);
    } catch (error) {
        console.error('[Contact Owl] Initialization failed.', error);
        canvas.remove();
        window.playContactOwlAnimation = () => Promise.resolve();
        return;
    }

    window.playContactOwlAnimation = function playContactOwlAnimation(button) {
        if (!button || !renderer || !owl) return Promise.resolve();

        const token = ++flightToken;
        const rect = button.getBoundingClientRect();
        const startX = rect.right;
        const startY = rect.top + rect.height / 2;
        const from = new THREE.Vector3(startX - width / 2, height / 2 - startY, 0);
        const to = new THREE.Vector3(width / 2 + 260, height / 2 + 150, 0);
        const curve = new THREE.LineCurve3(from, to);
        const duration = reduceMotion ? 1000 : 2200;
        const startedAt = performance.now();

        owl.visible = true;

        return new Promise((resolve) => {
            function frame(now) {
                if (token !== flightToken) {
                    resolve();
                    return;
                }

                const t = Math.max(0, Math.min(1, (now - startedAt) / duration));
                const progress = Math.pow(t, 1.7);
                const position = curve.getPoint(progress);
                const ahead = curve.getPoint(Math.min(1, progress + 0.01));
                const angle = Math.atan2(ahead.y - position.y, ahead.x - position.x);
                const appear = 1 - Math.pow(1 - Math.min(1, t / 0.12), 3) * 0.85;
                const seconds = (now - startedAt) / 1000;
                const phase = seconds * 15;
                const flap = reduceMotion ? 0 : Math.sin(phase);

                owl.position.copy(position);
                owl.position.z = -260 * progress;
                owl.scale.setScalar(owlScale * appear);
                wings.forEach((item) => {
                    item.arm.rotation.x = item.side * (0.12 - 0.8 * flap);
                });
                owl.position.y -= reduceMotion ? 0 : Math.cos(phase) * 6 * appear;
                owl.rotation.set(
                    Math.sin(phase) * 0.04,
                    -1 + 0.55 * Math.min(1, t * 2.2) + Math.sin(seconds * 2) * 0.03,
                    angle * 0.7 - 0.05 * Math.cos(phase)
                );
                head.rotation.set(0, -0.45, 0.12 + Math.sin(phase - 0.5) * 0.04);
                head.userData.env.rotation.z = Math.sin(seconds * 8) * 0.06;
                renderer.render(scene, camera);

                if (t < 1) {
                    requestAnimationFrame(frame);
                    return;
                }

                owl.visible = false;
                renderer.clear();
                resolve();
            }

            requestAnimationFrame(frame);
        });
    };
})();
