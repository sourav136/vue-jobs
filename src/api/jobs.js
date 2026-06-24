const BASE = import.meta.env.VITE_API_URL

export const getAllJobs = async () => {
  const res = await fetch(`${BASE}/api/jobs`)
  return res.json()
}

export const getJobById = async (id) => {
  const res = await fetch(`${BASE}/api/jobs/${id}`)
  return res.json()
}

export const createJob = async (jobData) => {
  const res = await fetch(`${BASE}/api/jobs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(jobData)
  })
  return res.json()
}

export const deleteJob = async (id) => {
  const res = await fetch(`${BASE}/api/jobs/${id}`, { method: 'DELETE' })
  return res.json()
}