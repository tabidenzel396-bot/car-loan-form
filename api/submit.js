export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const formData = req.body;
  
  // For now, just log it so you can see it in Vercel Logs
  console.log('Form submission:', formData);

  // Later you can save to DB or send email here
  
  return res.status(200).json({ success: true, message: 'Form received' });
}