// script.js

/**
 * دالة لحساب كفاءة المحرك
 * الكفاءة (η) = (القدرة الناتجة / الطاقة الحرارية الداخلة) * 100
 */
function calculateEfficiency() {
    // الحصول على القيم من حقول الإدخال
    const outputPowerInput = document.getElementById('output_power');
    const inputHeatInput = document.getElementById('input_heat');
    const resultElement = document.getElementById('efficiency_result');

    const Pout = parseFloat(outputPowerInput.value); // القدرة الناتجة
    const Qin = parseFloat(inputHeatInput.value);   // معدل الطاقة الحرارية الداخلة

    // التحقق من أن القيم المدخلة صحيحة وأرقام موجبة
    if (isNaN(Pout) || isNaN(Qin) || Pout <= 0 || Qin <= 0) {
        resultElement.textContent = "الرجاء إدخال أرقام صحيحة وموجبة.";
        resultElement.style.color = '#dc3545'; // لون أحمر للخطأ
        return;
    }

    // التحقق من أن القدرة الناتجة لا تتجاوز الطاقة الداخلة (لأن الكفاءة لا تزيد عن 100%)
    if (Pout > Qin) {
        resultElement.textContent = "القدرة الناتجة لا يمكن أن تتجاوز الطاقة الداخلة!";
        resultElement.style.color = '#dc3545';
        return;
    }

    // حساب الكفاءة
    const efficiency = (Pout / Qin) * 100;

    // عرض النتيجة
    resultElement.textContent = `${efficiency.toFixed(2)}%`;
    resultElement.style.color = '#28a745'; // لون أخضر للنتيجة الصحيحة
}