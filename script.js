
// ضعي رقم WhatsApp ديالك هنا
const phone = "212673885039";

const message =
"السلام عليكم، أريد الاستفسار عن مدفأة E.GENUINE D801.";

document.getElementById("whatsapp").href =
"https://wa.me/" + phone + "?text=" +
encodeURIComponent(message);

function shareWhatsApp() {
    const url = window.location.href;

    window.open(
        "https://wa.me/?text=" +
        encodeURIComponent("🔥 اكتشف مدفأة E.GENUINE D801!\n" + url),
        "_blank"
    );
}

function shareFacebook() {
    const url = window.location.href;

    window.open(
        "https://www.facebook.com/sharer/sharer.php?u=" +
        encodeURIComponent(url),
        "_blank"
    );
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href)
    .then(() => alert("تم نسخ رابط الإعلان بنجاح!"))
    .catch(() => alert("تعذر نسخ الرابط."));
}

