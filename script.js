document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       TRADUCCIONES
    ========================= */

    const translations = {

        es: {

            main_skill: "Junior developer",

            cv_title: "Currículum",
            github_title: "GitHub",
            linkedin_title: "LinkedIn",

            about_title: "Sobre mí",
            about_description:
                "Hola, me llamo Kenai y me gusta mucho el desarrollo. Disfruto creando cosas y convirtiendo ideas en realidad.",

            technologies_title: "Tecnologías",

            experience_title: "Experiencia",

            pontsoft_role:
                "Prácticas CFGS DAM",

            pontsoft_description:
                "Desarrollo y testing de un TPV (Terminal Punto de Venta), realizando tareas de testing como tester, además de reparación y mantenimiento de equipos informáticos. La experiencia tuvo una duración aproximada de 500-600 horas.",

            inetum_dam_role:
                "Desarrollo en Appian",

            inetum_dam_description:
                "Desarrollo en Appian durante aproximadamente 500-600 horas.",

            inetum_smx_role:
                "Prácticas CFGM SMX",

            inetum_smx_description:
                "Prácticas de aproximadamente 1000 horas, desarrollando en Appian.",

            education_title:
                "Formación",

            dam_description:
                "Actualmente cursando.",

            projects_title:
                "Proyectos",

            filter_all:
                "Todos",

            filter_apps:
                "Apps",

            filter_games:
                "Juegos",

            project_neon_title:
                "Neon Riders",

            project_game_subtitle:
                "Juego web online · Godot",

            project_neon_description:
                "Juego de motos de luz inspirado en Tron, con modo individual contra bots y multijugador online desde el navegador.",

            project_neon_play_link:
                "Jugar a Neon Riders online",

            project_neon_link:
                "Neon Riders en GitHub",

            project_shopping_title:
                "Lista de la Compra",

            project_app_subtitle:
                "Aplicación Android · Kotlin",

            project_shopping_description:
                "Aplicación Android para crear y gestionar listas de la compra, desarrollada en Kotlin.",

            project_shopping_link:
                "Lista de la Compra en GitHub",

            extra_title:
                "Extra",

            extra_placeholder_title:
                "Título",

            extra_placeholder_description:
                "Descripción"
        },


        en: {

            main_skill: "Junior developer",

            cv_title: "Resume",
            github_title: "GitHub",
            linkedin_title: "LinkedIn",

            about_title: "About me",
            about_description:
                "Hi, I'm Kenai, and I really enjoy software development. I love creating things and turning ideas into reality.",

            technologies_title: "Technologies",

            experience_title: "Experience",

            pontsoft_role:
                "Higher Degree Internship — DAM",

            pontsoft_description:
                "Development and testing of a POS (Point of Sale) system, performing testing tasks as a tester, as well as computer repair and maintenance. The internship lasted approximately 500-600 hours.",

            inetum_dam_role:
                "Appian Development",

            inetum_dam_description:
                "Appian development for approximately 500-600 hours.",

            inetum_smx_role:
                "Intermediate Degree Internship — SMX",

            inetum_smx_description:
                "Approximately 1000 hours of internship, developing in Appian.",

            education_title:
                "Education",

            dam_description:
                "Currently studying.",

            projects_title:
                "Projects",

            filter_all:
                "All",

            filter_apps:
                "Apps",

            filter_games:
                "Games",

            project_neon_title:
                "Neon Riders",

            project_game_subtitle:
                "Online web game · Godot",

            project_neon_description:
                "Tron-inspired light-cycle game with a single-player mode against bots and online multiplayer playable in your browser.",

            project_neon_play_link:
                "Play Neon Riders online",

            project_neon_link:
                "Neon Riders on GitHub",

            project_shopping_title:
                "Shopping List",

            project_app_subtitle:
                "Android app · Kotlin",

            project_shopping_description:
                "Android app for creating and managing shopping lists, developed in Kotlin.",

            project_shopping_link:
                "Shopping List on GitHub",

            extra_title:
                "Extra",

            extra_placeholder_title:
                "Title",

            extra_placeholder_description:
                "Description"
        },


        ca: {

            main_skill:
                "Desenvolupador júnior",

            cv_title:
                "Currículum",

            github_title:
                "GitHub",

            linkedin_title:
                "LinkedIn",

            about_title:
                "Sobre mi",

            about_description:
                "Hola, em dic Kenai i m'agrada molt el desenvolupament. Gaudeixo creant coses i convertint idees en realitat.",

            technologies_title:
                "Tecnologies",

            experience_title:
                "Experiència",

            pontsoft_role:
                "Pràctiques CFGS DAM",

            pontsoft_description:
                "Desenvolupament i testing d'un TPV (Terminal Punt de Venda), realitzant tasques de testing com a tester, a més de reparació i manteniment d'equips informàtics. L'experiència va tenir una durada aproximada de 500-600 hores.",

            inetum_dam_role:
                "Desenvolupament en Appian",

            inetum_dam_description:
                "Desenvolupament en Appian durant aproximadament 500-600 hores.",

            inetum_smx_role:
                "Pràctiques CFGM SMX",

            inetum_smx_description:
                "Pràctiques d'aproximadament 1000 hores, desenvolupant en Appian.",

            education_title:
                "Formació",

            dam_description:
                "Actualment cursant.",

            projects_title:
                "Projectes",

            filter_all:
                "Tots",

            filter_apps:
                "Apps",

            filter_games:
                "Jocs",

            project_neon_title:
                "Neon Riders",

            project_game_subtitle:
                "Joc web en línia · Godot",

            project_neon_description:
                "Joc de motos de llum inspirat en Tron, amb mode individual contra bots i multijugador en línia des del navegador.",

            project_neon_play_link:
                "Jugar a Neon Riders en línia",

            project_neon_link:
                "Neon Riders a GitHub",

            project_shopping_title:
                "Llista de la Compra",

            project_app_subtitle:
                "Aplicació Android · Kotlin",

            project_shopping_description:
                "Aplicació Android per crear i gestionar llistes de la compra, desenvolupada en Kotlin.",

            project_shopping_link:
                "Llista de la Compra a GitHub",

            extra_title:
                "Extra",

            extra_placeholder_title:
                "Títol",

            extra_placeholder_description:
                "Descripció"
        }

    };


    /* =========================
       CAMBIAR IDIOMA
    ========================= */

    const languageButtons =
        document.querySelectorAll(".language-button");


    function changeLanguage(language) {

        if (!translations[language]) {
            language = "es";
        }


        document.documentElement.lang =
            language;


        /* TEXTOS */

        document
            .querySelectorAll("[data-i18n]")
            .forEach((element) => {

                const key =
                    element.dataset.i18n;


                if (
                    translations[language][key] !==
                    undefined
                ) {

                    element.textContent =
                        translations[language][key];

                }

            });


        /* TITLES */

        document
            .querySelectorAll("[data-i18n-title]")
            .forEach((element) => {

                const key =
                    element.dataset.i18nTitle;


                if (
                    translations[language][key] !==
                    undefined
                ) {

                    element.setAttribute(
                        "title",
                        translations[language][key]
                    );

                }

            });


        /* ETIQUETAS ACCESIBLES */

        document
            .querySelectorAll("[data-i18n-aria-label]")
            .forEach((element) => {

                const key =
                    element.dataset.i18nAriaLabel;


                if (
                    translations[language][key] !==
                    undefined
                ) {

                    element.setAttribute(
                        "aria-label",
                        translations[language][key]
                    );

                }

            });


        /* BOTÓN ACTIVO */

        languageButtons.forEach((button) => {

            button.classList.toggle(
                "active",
                button.dataset.language === language
            );

        });


        /* GUARDAR IDIOMA */

        localStorage.setItem(
            "portfolio-language",
            language
        );

    }


    languageButtons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                changeLanguage(
                    button.dataset.language
                );

            }
        );

    });


    const savedLanguage =
        localStorage.getItem(
            "portfolio-language"
        ) || "es";


    changeLanguage(savedLanguage);


    /* =========================
       FILTROS DE PROYECTOS
    ========================= */

    const filters =
        document.querySelectorAll(
            ".project-filter"
        );


    const projects =
        document.querySelectorAll(
            ".project"
        );


    filters.forEach((filter) => {

        filter.addEventListener(
            "click",
            () => {

                const selectedFilter =
                    filter.dataset.filter;


                /* BOTÓN ACTIVO */

                filters.forEach((button) => {

                    button.classList.remove(
                        "active"
                    );

                });


                filter.classList.add(
                    "active"
                );


                /* FILTRAR PROYECTOS */

                projects.forEach((project) => {

                    const category =
                        project
                            .dataset
                            .category;


                    if (
                        selectedFilter === "all" ||
                        category === selectedFilter
                    ) {

                        project.classList.remove(
                            "hidden"
                        );

                    } else {

                        project.classList.add(
                            "hidden"
                        );

                    }

                });

            }
        );

    });


    /* =========================
       FALLBACK DE LOGOS
    ========================= */

    const logoImages =
        document.querySelectorAll(
            ".logo-icon img"
        );


    logoImages.forEach((image) => {

        image.addEventListener(
            "error",
            () => {

                image.style.display =
                    "none";


                const fallback =
                    image.parentElement
                        .querySelector(
                            ".logo-fallback"
                        );


                if (fallback) {

                    fallback.style.display =
                        "block";

                }

            }
        );

    });

});