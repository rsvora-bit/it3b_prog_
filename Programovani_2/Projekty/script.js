function zeptejSeNaJmeno() {
    let jmeno = prompt("Jak se jmenuješ?");
    if (jmeno != null && jmeno != "") {
        document.getElementById("pozdrav").textContent = "Ahoj " + jmeno + ", vítej na TechHistory!";
    }
}
function zobrazRok(rok) {
    let text = "";
    if (rok == 1972) text = "Pong od Atari: jednoduchá arkádová hra se dvěma pálkami.";
    else if (rok == 1978) text = "Space Invaders: jedna z nejznámějších raných stříleček.";
    else if (rok == 1985) text = "Super Mario Bros. pro NES: slavná plošinovka od Nintenda.";
    else if (rok == 1993) text = "Doom: důležitý milník 3D stříleček na PC.";
    else if (rok == 1994) text = "PlayStation: konzole od Sony přinesla CD a mnoho 3D her.";
    else if (rok == 2001) text = "GTA III: otevřený 3D svět ve velkém městě.";
    else if (rok == 2011) text = "Minecraft: oficiální vydání stavební hry s otevřeným světem.";
    else if (rok == 2017) text = "Fortnite Battle Royale: populární online hraní.";
    else if (rok == 2026) text = "AI při vývoji her: nástroje jako Rosebud AI a Google Playground pomáhají vytvořit prototyp ze zadání.";
    document.getElementById("udalost").innerHTML = rok + " – " + text;
}
function porovnejSestavu() {
    let cpu = document.getElementById("cpu").value;
    let gpu = document.getElementById("gpu").value;
    let pouziti = document.querySelector('input[name="pouziti"]:checked').value;
    let kontrola = document.getElementById("upozorneni").checked;
    let urovenCpu = 1;
    let urovenGpu = 1;
    if (cpu == "14600" || cpu == "7800") urovenCpu = 3;
    if (gpu == "4070" || gpu == "7800") urovenGpu = 3;
    let rozdil = Math.abs(urovenCpu - urovenGpu);
    let text = "";
    if (cpu == "5600" && gpu == "4070") text = "CPU bude v některých hrách s vysokými FPS omezujícím faktorem, zejména v 1080p.";
    else if (cpu == "12400" && gpu == "3060") text = "Vyvážená starší střední třída vhodná především pro hraní v 1080p.";
    else if (cpu == "7800" && gpu == "4070") text = "Velmi dobrá herní kombinace, vhodná i pro vyšší obnovovací frekvenci.";
    else if (cpu == "5600" && gpu == "3060") text = "Rozumná cenově dostupná kombinace pro hraní v 1080p.";
    else if (cpu == "14600" && gpu == "7800") text = "Silná sestava, která je vhodná i pro hraní ve 1440p.";
    else if (cpu == "7800" && gpu == "3060") text = "Procesor má oproti této grafické kartě velkou výkonovou rezervu; ve hrách bude často limitovat GPU.";
    else if (cpu == "12400" && gpu == "4070") text = "Použitelná kombinace, ale v některých hrách s vysokými FPS může omezovat procesor.";
    else if (gpu == "3060") text = "Funkční herní kombinace, vhodná hlavně pro 1080p; v náročných hrách bude často rozhodovat výkon GPU.";
    else if (cpu == "5600" || cpu == "12400") text = "Použitelná kombinace, ale se silnější grafikou může být v některých hrách limitující procesor.";
    else text = "Obecně vyvážená vyšší herní třída. Výsledek závisí na konkrétní hře a rozlišení.";
    text += " Orientační rozdíl výkonnostních tříd v této školní tabulce: " + rozdil + ".";
    if (pouziti == "1440") text += " Pro 1440p má grafická karta obvykle větší vliv než pro 1080p.";
    else text += " V 1080p a při vysokých FPS se častěji projeví výkon procesoru.";
    if (kontrola) text += " Zkontroluj také socket základní desky, napájecí zdroj, místo ve skříni a chlazení.";
    document.getElementById("vysledek").innerHTML = text;
}
