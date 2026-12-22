function nextPage(from, to) {
    document.getElementById("page" + from).style.display = "none";
    document.getElementById("page" + to).style.display = "block";
}

function cekJawaban1() {
    const jawaban = document.querySelector('input[name="jawaban1"]:checked');

    if (!jawaban) {
        alert("Pilih jawaban dulu sayang! 😤");
        return;
    }

    if (jawaban.value === "C") {
        alert("YEAY BENERR SAYANGG 😍❤️");
        nextPage(4, 5);
    } else {
        alert("MASA LUPA LAGI AH 😭");
    }
}

function cekJawaban2() {
    const jawaban = document.getElementById("jawaban2").value.trim().toLowerCase();
    
    if (!jawaban) {
        alert("Jawab dulu beeeebbbbbb");
        return;
    }

    if (jawaban.includes("gacoan")) {
        alert("WIIII HEBATT EUYY SAYANGKUUU😍");
        nextPage(5, 6);
    } else {
        alert("Clue nya dari huruf G")
    }
}

function cekJawaban3() {
    const jawaban = document.querySelector('input[name="jawaban3"]:checked');

    if (!jawaban) {
        alert("Pilih jawaban dulu sayang! 😤");
        return;
    }

    if (jawaban.value === "B") {
        alert("ANJAII TANGGAL LAHIRNYA SAMA NIH YEEE 😆😆");
        nextPage(6, 7);
    } else {
        alert("Salah? yang bener ae bray😇😇");
    }
}
