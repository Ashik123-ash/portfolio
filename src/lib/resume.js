/**
 * Resume helpers.
 *
 * The resume is intentionally NOT bundled as a fake PDF. Drop the real file at
 * public/ashik_resume.pdf and these helpers will activate automatically.
 */

export async function isResumeAvailable(path = '/ashik_resume.pdf') {
  try {
    const response = await fetch(path, { method: 'HEAD', cache: 'no-store' });
    if (!response.ok) return false;
    const type = (response.headers.get('content-type') || '').toLowerCase();
    // Guards against dev servers returning index.html for a missing file.
    return type.includes('pdf') || type.includes('octet-stream');
  } catch {
    return false;
  }
}

/**
 * Opens the resume in a new tab (view) or downloads it.
 * Returns false when the PDF has not been added yet.
 */
export async function openResume(path = '/ashik_resume.pdf', mode = 'view') {
  const available = await isResumeAvailable(path);
  if (!available) return false;

  const link = document.createElement('a');
  link.href = path;
  if (mode === 'download') {
    link.download = 'Mahammad-Ashik-Resume.pdf';
  } else {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  document.body.appendChild(link);
  link.click();
  link.remove();
  return true;
}

export const RESUME_MISSING_MESSAGE =
  'Resume PDF isn’t available yet. Add ashik_resume.pdf to the public folder to enable this.';
