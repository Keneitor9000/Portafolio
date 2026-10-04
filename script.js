document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       TRADUCCIONES
    ========================= */

    const translations = {

        es: {

            main_skill: "Habilidad principal?",

            cv_title: "Currículum",
            github_title: "GitHub",
            linkedin_title: "LinkedIn",

            about_title: "Sobre mí",
            about_description: "Descripción",

            technologies_title: "Tecnologías",

            experience_title: "Experiencia",

            pontsoft_role:
                "Prácticas CFGS DAM",

            pontsoft_description:
                "Desarrollo y testing de un TPV (Terminal Punto de Venta), realizando tareas de testing como tester, además de reparación y mantenimiento de equipos informáticos.",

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

            filter_testing:
                "Testing",

            project_placeholder_title:
                "Proyecto",

            project_placeholder_subtitle:
                "Subtítulo",

            project_placeholder_description:
                "Descripción",

            extra_title:
                "Extra",

            extra_placeholder_title:
                "Título",

            extra_placeholder_description:
                "Descripción"
        },


        en: {

            main_skill: "Main skill?",

            cv_title: "Resume",
            github_title: "GitHub",
            linkedin_title: "LinkedIn",

            about_title: "About me",
            about_description: "Description",

            technologies_title: "Technologies",

            experience_title: "Experience",

            pontsoft_role:
                "Higher Degree Internship — DAM",

            pontsoft_description:
                "Development and testing of a POS (Point of Sale) system, performing testing tasks as a tester, as well as computer repair and maintenance.",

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

            filter_testing:
                "Testing",

            project_placeholder_title:
                "Project",

            project_placeholder_subtitle:
                "Subtitle",

            project_placeholder_description:
                "Description",

            extra_title:
                "Extra",

            extra_placeholder_title:
                "Title",

            extra_placeholder_description:
                "Description"
        },


        ca: {

            main_skill:
                "Habilitat principal?",

            cv_title:
                "Currículum",

            github_title:
                "GitHub",

            linkedin_title:
                "LinkedIn",

            about_title:
                "Sobre mi",

            about_description:
                "Descripció",

            technologies_title:
                "Tecnologies",

            experience_title:
                "Experiència",

            pontsoft_role:
                "Pràctiques CFGS DAM",

            pontsoft_description:
                "Desenvolupament i testing d'un TPV (Terminal Punt de Venda), realitzant tasques de testing com a tester, a més de reparació i manteniment d'equips informàtics.",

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

            filter_testing:
                "Testing",

            project_placeholder_title:
                "Projecte",

            project_placeholder_subtitle:
                "Subtítol",

            project_placeholder_description:
                "Descripció",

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

                    const technologies =
                        project
                            .dataset
                            .technologies
                            .split(",")
                            .map(
                                technology =>
                                    technology.trim()
                            );


                    if (
                        selectedFilter === "all" ||
                        technologies.includes(
                            selectedFilter
                        )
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