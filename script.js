document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =================================================
           ELEMENTOS
        ================================================= */

        const envelopeScreen =
            document.getElementById(
                "envelope-screen"
            );


        const envelope =
            document.querySelector(
                ".envelope"
            );


        const openButton =
            document.getElementById(
                "open-envelope"
            );


        const invitation =
            document.getElementById(
                "invitation"
            );


        const petalsContainer =
            document.getElementById(
                "petals-container"
            );


        const music =
            document.getElementById(
                "wedding-music"
            );


        const musicButton =
            document.getElementById(
                "music-button"
            );



        /* =================================================
           ABRIR EL SOBRE
        ================================================= */

        if (openButton) {

            openButton.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    event.stopPropagation();


                    /*
                     * ESTA ES LA PARTE IMPORTANTE:
                     * agrega la clase "open"
                     * al sobre.
                     */

                    if (envelope) {

                        envelope.classList.add(
                            "open"
                        );

                    }


                    /*
                     * Cambiar texto
                     */

                    const openText =
                        document.querySelector(
                            ".open-text"
                        );


                    if (openText) {

                        openText.textContent =
                            "Nuestra historia comienza...";

                    }


                    /*
                     * Después de la animación
                     */

                    setTimeout(
                        function () {

                            if (envelopeScreen) {

                                envelopeScreen.classList.add(
                                    "hidden"
                                );

                            }


                            if (invitation) {

                                invitation.classList.remove(
                                    "hidden"
                                );

                                invitation.classList.add(
                                    "fade-in"
                                );

                            }


                            startPetals();

                            playMusic();


                        },
                        1600
                    );

                },
                false
            );

        }



        /* =================================================
           MÚSICA
        ================================================= */

        function playMusic() {

            if (!music) {
                return;
            }


            music.volume = 0.45;


            music.play().then(
                function () {

                    if (musicButton) {

                        musicButton.textContent =
                            "♫";

                    }

                }
            ).catch(
                function () {

                    /*
                     * Algunos navegadores requieren
                     * interacción adicional.
                     */

                    if (musicButton) {

                        musicButton.textContent =
                            "♪";

                    }

                }
            );

        }



        /* =================================================
           BOTÓN DE MÚSICA
        ================================================= */

        if (musicButton) {

            musicButton.addEventListener(
                "click",
                function () {

                    if (!music) {
                        return;
                    }


                    if (music.paused) {

                        music.play();

                        musicButton.textContent =
                            "♫";

                    } else {

                        music.pause();

                        musicButton.textContent =
                            "♪";

                    }

                }
            );

        }



        /* =================================================
           PÉTALOS
        ================================================= */

        function createPetal() {

            if (!petalsContainer) {
                return;
            }


            const petal =
                document.createElement(
                    "span"
                );


            petal.className =
                "petal";


            petal.style.left =
                Math.random() * 100 +
                "vw";


            const size =
                Math.random() * 4 + 3;


            petal.style.width =
                size + "px";


            petal.style.height =
                size + "px";


            const duration =
                Math.random() * 4 + 4;


            petal.style.animationDuration =
                duration + "s";


            petal.style.opacity =
                Math.random() * .6 + .3;


            petalsContainer.appendChild(
                petal
            );


            setTimeout(
                function () {

                    petal.remove();

                },
                (duration + 1) * 1000
            );

        }



        function startPetals() {


            /*
             * Primera lluvia
             */

            for (
                let i = 0;
                i < 30;
                i++
            ) {

                setTimeout(
                    function () {

                        createPetal();

                    },
                    i * 100
                );

            }


            /*
             * Lluvia continua
             */

            setInterval(
                function () {

                    createPetal();

                },
                250
            );

        }



        /* =================================================
           CRONÓMETRO
        ================================================= */

        const weddingDate =
            new Date(
                "November 7, 2026 16:00:00"
            ).getTime();



        function updateCountdown() {


            const now =
                new Date().getTime();


            const distance =
                weddingDate - now;


            const days =
                document.getElementById(
                    "days"
                );


            const hours =
                document.getElementById(
                    "hours"
                );


            const minutes =
                document.getElementById(
                    "minutes"
                );


            const seconds =
                document.getElementById(
                    "seconds"
                );


            if (
                !days ||
                !hours ||
                !minutes ||
                !seconds
            ) {

                return;

            }


            if (distance <= 0) {

                days.textContent = "00";

                hours.textContent = "00";

                minutes.textContent = "00";

                seconds.textContent = "00";

                return;

            }


            const dayValue =
                Math.floor(
                    distance /
                    (1000 * 60 * 60 * 24)
                );


            const hourValue =
                Math.floor(
                    (
                        distance %
                        (1000 * 60 * 60 * 24)
                    )
                    /
                    (1000 * 60 * 60)
                );


            const minuteValue =
                Math.floor(
                    (
                        distance %
                        (1000 * 60 * 60)
                    )
                    /
                    (1000 * 60)
                );


            const secondValue =
                Math.floor(
                    (
                        distance %
                        (1000 * 60)
                    )
                    /
                    1000
                );


            days.textContent =
                String(dayValue);


            hours.textContent =
                String(hourValue)
                .padStart(2, "0");


            minutes.textContent =
                String(minuteValue)
                .padStart(2, "0");


            seconds.textContent =
                String(secondValue)
                .padStart(2, "0");

        }


        updateCountdown();


        setInterval(
            updateCountdown,
            1000
        );



        /* =================================================
           EFECTO DE APARICIÓN
        ================================================= */

        const sections =
            document.querySelectorAll(
                ".section"
            );


        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "visible"
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.15
                }
            );


        sections.forEach(
            function (section) {

                observer.observe(
                    section
                );

            }
        );


    }
);