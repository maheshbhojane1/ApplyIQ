import axios from "axios";

// 1. Remotive API — Remote jobs (completely free, no key needed)
export const fetchRemotiveJobs = async (search = "") => {
  const res = await axios.get(
    `https://remotive.com/api/remote-jobs?search=${search}&limit=20`
  );
  return res.data.jobs.map((j) => ({
    id: `remotive-${j.id}`,
    title: j.title,
    company: j.company_name,
    location: j.candidate_required_location || "Remote",
    url: j.url,
    platform: "Remotive",
    type: j.job_type || "Full-time",
    salary: j.salary || "",
    logo: j.company_logo || null,
    posted: j.publication_date,
    tags: j.tags || [],
  }));
};

// 2. The Muse API — Tech jobs (free, no key needed)
export const fetchMuseJobs = async (search = "") => {
  const res = await axios.get(
    `https://www.themuse.com/api/public/jobs?descending=true&page=1&per_page=20`
  );
  const jobs = res.data.results || [];
  return jobs
    .filter((j) =>
      search
        ? j.name.toLowerCase().includes(search.toLowerCase())
        : true
    )
    .map((j) => ({
      id: `muse-${j.id}`,
      title: j.name,
      company: j.company?.name || "Unknown",
      location: j.locations?.[0]?.name || "Remote",
      url: j.refs?.landing_page || "#",
      platform: "The Muse",
      type: j.type || "Full-time",
      salary: "",
      logo: j.company?.refs?.logo_image || null,
      posted: j.publication_date,
      tags: j.categories?.map((c) => c.name) || [],
    }));
};

// 3. Internshala — Direct link (no API, redirect)
export const getInternshalaUrl = (search = "") =>
  `https://internshala.com/internships/${search}-internship`;

// 4. LinkedIn — Direct link
export const getLinkedInUrl = (search = "") =>
  `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(search)}`;

// 5. Naukri — Direct link
export const getNaukriUrl = (search = "") =>
  `https://www.naukri.com/${search.toLowerCase().replace(/ /g, "-")}-jobs`;

// 6. Indeed — Direct link
export const getIndeedUrl = (search = "") =>
  `https://in.indeed.com/jobs?q=${encodeURIComponent(search)}`;

// 7. Wellfound — Direct link
export const getWellfoundUrl = (search = "") =>
  `https://wellfound.com/jobs?q=${encodeURIComponent(search)}`;

// 8. Adzuna API (free tier — 200 calls/day)
export const fetchAdzunaJobs = async (search = "") => {
  // Sign up free at: https://developer.adzuna.com
  const APP_ID = process.env.REACT_APP_ADZUNA_APP_ID;
  const APP_KEY = process.env.REACT_APP_ADZUNA_APP_KEY;

  if (!APP_ID || !APP_KEY) return [];

  const res = await axios.get(
    `https://api.adzuna.com/v1/api/jobs/in/search/1`,
    {
      params: {
        app_id: APP_ID,
        app_key: APP_KEY,
        what: search,
        results_per_page: 20,
      },
    }
  );
  return (res.data.results || []).map((j) => ({
    id: `adzuna-${j.id}`,
    title: j.title,
    company: j.company?.display_name || "Unknown",
    location: j.location?.display_name || "India",
    url: j.redirect_url,
    platform: "Adzuna",
    type: "Full-time",
    salary: j.salary_min
      ? `₹${Math.round(j.salary_min / 1000)}k`
      : "",
    logo: null,
    posted: j.created,
    tags: [],
  }));
};

// Fetch all API jobs combined
export const fetchAllJobs = async (search = "") => {
  const results = await Promise.allSettled([
    fetchRemotiveJobs(search),
    fetchMuseJobs(search),
    fetchAdzunaJobs(search),
  ]);

  return results
    .filter((r) => r.status === "fulfilled")
    .flatMap((r) => r.value);
};