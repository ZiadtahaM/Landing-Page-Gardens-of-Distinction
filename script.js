(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  var form = document.getElementById('quote-form');
  if (!form) return;
  var ok = document.getElementById('form-ok');
  var waSend = document.getElementById('wa-send');
  var SHOP_WA = '966500000000';

  function setError(name, msg) {
    var el = form.querySelector('[data-err="' + name + '"]');
    if (el) el.textContent = msg || '';
    var input = form.querySelector('[name="' + name + '"]');
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    var okAll = true;
    var phone = form.phone.value.replace(/[\s-]/g, '');
    if (form.name.value.trim().length < 2) { setError('name', 'اكتب اسمك'); okAll = false; } else setError('name', '');
    if (!/^(?:\+?966|0)?5\d{8}$/.test(phone)) { setError('phone', 'رقم جوال سعودي: 05XXXXXXXX'); okAll = false; } else setError('phone', '');
    if (!form.property.value) { setError('property', 'اختر نوع العقار'); okAll = false; } else setError('property', '');
    if (!form.service.value) { setError('service', 'اختر الخدمة المطلوبة'); okAll = false; } else setError('service', '');
    return okAll;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var bad = form.querySelector('[aria-invalid="true"]');
      if (bad) bad.focus();
      return;
    }
    var lines = [
      'طلب عرض سعر — حدائق التميّز',
      'الاسم: ' + form.name.value.trim(),
      'الجوال: ' + form.phone.value.trim(),
      'نوع العقار: ' + form.property.value,
      'الخدمة: ' + form.service.value
    ];
    if (form.area.value.trim()) lines.push('المساحة: ' + form.area.value.trim() + ' م²');
    if (form.notes.value.trim()) lines.push('ملاحظات: ' + form.notes.value.trim());

    var url = 'https://wa.me/' + SHOP_WA + '?text=' + encodeURIComponent(lines.join('\n'));
    waSend.href = url;
    ok.hidden = false;
    window.open(url, '_blank', 'noopener');
    ok.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  ['name', 'phone', 'property', 'service'].forEach(function (n) {
    var el = form.querySelector('[name="' + n + '"]');
    if (el) el.addEventListener('input', function () { setError(n, ''); });
  });
})();
