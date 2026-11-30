export {};
const copy = document.querySelector<HTMLButtonElement>('[data-copy-email]');
const copyStatus = document.querySelector<HTMLElement>('#copy-status');
if (copy) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.copyEmail || ''); if (copyStatus) copyStatus.textContent = 'Đã sao chép địa chỉ email.'; }
    catch { if (copyStatus) copyStatus.textContent = 'Bạn có thể chọn và sao chép địa chỉ email ở trên.'; }
  });
}
const form = document.querySelector<HTMLFormElement>('#contact-form');
const submit = document.querySelector<HTMLButtonElement>('#contact-submit');
const result = document.querySelector<HTMLElement>('#form-result');
const formStatus = document.querySelector<HTMLElement>('#form-status');
const preview = document.querySelector<HTMLElement>('#email-preview');
const draft = document.querySelector<HTMLAnchorElement>('#email-draft');
if (form && submit && result && formStatus && preview && draft) {
  submit.disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || '').trim();
    const body = `Xin chào NEO Arch,\n\nTôi là ${value('name')}.\nEmail liên hệ: ${value('email')}\nQuan tâm: ${value('service')}\nĐịa điểm: ${value('location') || 'Chưa xác định'}\n\n${value('message')}\n\nTrân trọng,\n${value('name')}`;
    const recipient = form.dataset.email || '';
    preview.textContent = body;
    const demoEmail = !recipient || recipient.endsWith('.example');
    formStatus.textContent = demoEmail ? 'Bản nháp đã sẵn sàng bên dưới. Website đang dùng email minh họa; chủ website cần cấu hình email thật trước khi gửi.' : 'Bản nháp đã sẵn sàng. Bạn có thể mở ứng dụng email để xem lại và gửi.';
    draft.hidden = demoEmail;
    if (!demoEmail) draft.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(`Trao đổi dự án ${value('service')} — ${value('name').replace(/[\r\n]/g, ' ')}`)}&body=${encodeURIComponent(body)}`;
    result.hidden = false;
    result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
  });
}
