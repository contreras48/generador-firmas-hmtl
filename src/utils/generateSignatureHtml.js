import DOMPurify from 'dompurify'

const logoUrl = 'https://via.placeholder.com/100x100.png?text=Logo';
const linkedinIcon = 'https://cdn-icons-png.flaticon.com/32/174/174857.png';
const facebookIcon = 'https://cdn-icons-png.flaticon.com/32/733/733547.png';
const instagramIcon = 'https://cdn-icons-png.flaticon.com/32/2111/2111463.png';

const sanitizeValue = (value) => {
  if (!value) return '';
  return String(value)
    .trim()
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
};

export function generateSignatureHtml(data) {
  const fullName = sanitizeValue(data.fullName) || 'Nombre Apellido';
  const title = sanitizeValue(data.title) || 'Cargo profesional';
  const email = sanitizeValue(data.email) || 'correo@empresa.com';
  const phone = sanitizeValue(data.phone) || '+56 9 1234 5678';
  const website = sanitizeValue(data.website) || 'www.empresa.com';
  const logoUrlValue = sanitizeValue(data.logoUrl) || logoUrl;
  const linkedin = sanitizeValue(data.linkedin);
  const facebook = sanitizeValue(data.facebook);
  const instagram = sanitizeValue(data.instagram);

  const socialLinks = [];

  if (linkedin) {
    socialLinks.push(`      <a href="${linkedin}" target="_blank" style="text-decoration:none;margin-right:8px;display:inline-block;"><img src="${linkedinIcon}" alt="LinkedIn" width="24" height="24" style="display:block;border:0;" /></a>`);
  }
  if (facebook) {
    socialLinks.push(`      <a href="${facebook}" target="_blank" style="text-decoration:none;margin-right:8px;display:inline-block;"><img src="${facebookIcon}" alt="Facebook" width="24" height="24" style="display:block;border:0;" /></a>`);
  }
  if (instagram) {
    socialLinks.push(`      <a href="${instagram}" target="_blank" style="text-decoration:none;display:inline-block;"><img src="${instagramIcon}" alt="Instagram" width="24" height="24" style="display:block;border:0;" /></a>`);
  }

  const html = `
  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f4f7fb;padding:20px;">
    <tr>
      <td align="center">
        <table cellpadding="0" cellspacing="0" border="0" width="600" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:100%;">
          <tr>
            <td style="padding:24px;">
              <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
                <tr>
                  <td width="120" valign="top" style="padding-right:16px;">
                    <img src="${logoUrlValue}" alt="Logo corporativo" width="100" style="display:block;border:0;max-width:100%;height:auto;" />
                  </td>
                  <td valign="top" style="font-family:Arial,Helvetica,sans-serif;color:#0f274a;">
                    <p style="margin:0 0 8px;font-size:18px;font-weight:700;">${fullName}</p>
                    <p style="margin:0 0 16px;font-size:14px;color:#475569;">${title}</p>
                    <table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#344054;line-height:1.6;">
                      <tr><td style="padding:0 0 6px;"><img src="https://cdn-icons-png.flaticon.com/128/646/646094.png" width="18" style="vertical-align:middle;display:inline-block;border:0;margin-right: 5px;" /> </td><td style="padding:0 0 6px;"><a href="mailto:${email}" style="color:#0d4e9b;text-decoration:none;">${email}</a></td></tr>
                      <tr><td style="padding:0 0 6px;"><img src="https://cdn-icons-png.flaticon.com/128/159/159832.png" width="18" style="vertical-align:middle;display:inline-block;border:0;margin-right: 5px;" /> </td><td style="padding:0 0 6px;">${phone}</td></tr>
                      <tr><td style="padding:0 0 6px;"><img src="https://cdn-icons-png.flaticon.com/128/13446/13446270.png" width="18" style="vertical-align:middle;display:inline-block;border:0;margin-right: 5px;" /> </td><td style="padding:0 0 6px;"><a href="${website}" style="color:#0d4e9b;text-decoration:none;">${website}</a></td></tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top:22px;">
                    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#eef4ff;border-radius:12px;padding:14px;font-family:Arial,Helvetica,sans-serif;">
                      <tr>
                        <td style="font-size:13px;color:#334155;">Conéctate con nosotros</td>
                        <td align="right" style="font-size:0;">
${socialLinks.length > 0 ? socialLinks.join('\n') : '                          <span style="font-size:13px;color:#94a3b8;">Sin redes sociales añadidas</span>'}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>`;

  const html = `
  <table>
    ...
  </table>
`;

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      'table',
      'tbody',
      'tr',
      'td',
      'img',
      'a',
      'p',
      'br',
      'span'
    ],
    ALLOWED_ATTR: [
      'href',
      'src',
      'width',
      'height',
      'style',
      'align',
      'cellpadding',
      'cellspacing',
      'border',
      'target',
      'valign'
    ]
  });
}
