/* Sends a copy of a family's form to BHA's private list, in addition to the email. It can add only; it can never read the list. */
function bhaFamilyCopy(form, kind) {
  try {
    var d = { form: kind };
    new FormData(form).forEach(function (v, k) { if (k.charAt(0) !== '_') d[k] = d[k] ? d[k] + ', ' + v : String(v); });
    fetch('https://vlnkonohruekslfoazzx.supabase.co/rest/v1/rpc/bha_family_form', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: 'sb_publishable_Q2sWd7f1pxDzDhpjPBgrZQ_MJolelnk' }, body: JSON.stringify({ p: d }) }).catch(function () {});
  } catch (e) {}
}
