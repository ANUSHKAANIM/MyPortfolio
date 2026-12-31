export async function POST(req: Request) {
  try {
    const body = await req.json()
    const message: string = body?.message || ""
    const token = process.env.HF_TOKEN

    if (!message.trim()) {
      return Response.json({
        reply: "⚠️ Please enter a message."
      })
    }


    const msg = message.toLowerCase().trim()
    if (/email|e-mail|contact|mail id/.test(msg)) {
      return Response.json({ reply: "Institute email: anushkan24@iitk.ac.in\n\nPersonal email: nimanushka@gmail.com\n\nLinkedIn: https://www.linkedin.com/in/anushka-nim-861378332" })
    }


    /* -----------------------------
    INTENT DETECTION
    ------------------------------ */

    const intents = {
    github: /github|git hub/.test(msg),

    linkedin: /linkedin/.test(msg),

    repos: /project|projects|repo|repos|repositories|portfolio|my work|github projects/.test(msg),

    explain: /explain.*project|project.*explain/.test(msg)
    }

    /* -----------------------------
       TOOL 1: GitHub Profile
    ------------------------------ */

    if (intents.github) {
        return Response.json({
            reply: `
    ### 🧑‍💻 GitHub Profile

    Explore Anushka's projects and open-source work:

    🔗 https://github.com/ANUSHKAANIM
            `.trim()
        })
    }



    /* -----------------------------
       TOOL 2: GitHub Repositories
    ------------------------------ */

    /* -----------------------------
    TOOL 2: GitHub Repositories
    ------------------------------ */

    if (intents.repos) {
    try {
        const repoRes = await fetch(
        "https://api.github.com/users/ANUSHKAANIM/repos",
        {
            headers: {
            Accept: "application/vnd.github+json"
            },
            cache: "no-store"
        }
        )

        if (!repoRes.ok) {
        throw new Error("GitHub API failed")
        }

        const repos = await repoRes.json()

        if (!Array.isArray(repos)) {
        throw new Error("Invalid GitHub response")
        }

        // remove forks
        const filtered = repos.filter((repo: any) => !repo.fork)

                // sort by stars
                const sorted = filtered.sort(
                (a: any, b: any) => b.stargazers_count - a.stargazers_count
                )

                // limit projects
                const topRepos = sorted.slice(0, 5)

                const formatted = filtered
        .sort((a: any, b: any) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
        .slice(0, 5)
        .map((repo: any) => {
            return `
        ### 🚀 ${repo.name}

        📌 ${repo.description ?? "Project currently under development"}

        💻 Language: ${repo.language ?? "Not specified"}

        ⭐ Stars: ${repo.stargazers_count}

        🔗 ${repo.html_url}
        `
        })
        .join("\n")

        return Response.json({
        reply: `
    ## 📂 Anushka's GitHub Projects

    ${formatted}

    🔗 View all repositories  
    https://github.com/ANUSHKAANIM
    `
        })
    } catch (err) {
        console.error("GitHub fetch error:", err)

        return Response.json({
        reply: "⚠️ Unable to fetch GitHub repositories right now."
        })
    }
    }

    /* -----------------------------
       TOOL 3: LinkedIn
    ------------------------------ */

    if (intents.linkedin) {
        return Response.json({
            reply: `
    ### 💼 LinkedIn

    Connect with Anushka:

    🔗 https://www.linkedin.com/in/anushka-nim-861378332
            `.trim()
        })
        }

    /* -----------------------------
       TOOL 4: Project Explanation
    ------------------------------ */

    if (!token) {
      return Response.json({ reply: "The AI service is currently unavailable. Please explore the research and projects sections or contact Anushka directly." })
    }

    if (intents.explain) {
      const explainPrompt = `
Explain one of Anushka Nim's projects in a recruiter-friendly format.

Use this structure:

### Project Overview
### Problem Solved
### Technologies Used
### Impact
`

      const aiReply = await callAI(token, explainPrompt, message)

      return Response.json({ reply: aiReply })
    }

    /* -----------------------------
       TOOL 5: Portfolio AI Agent
    ------------------------------ */

    const systemPrompt = `
You are the AI assistant for Anushka Nim.

PROFILE
Undergraduate at IIT Kanpur (expected 2028), working across:
- Machine Learning and Data Science
- Optimization and Reinforcement Learning
- Full-stack software engineering
Manager of IIT Kanpur's Outreach Cell (leads 40+ Secretaries). Target: Summer 2027 internships in AI/ML, Data Science, SDE and PM.

SKILLS
- Languages: Python, SQL, C++, JavaScript, TypeScript
- ML / AI: PyTorch, scikit-learn, XGBoost, LightGBM, Neural Networks, Reinforcement Learning, Pointer Networks
- Optimization: MILP, CPLEX, beam search, TOPTW (Team Orienteering Problem with Time Windows)
- Data: Pandas, NumPy, Matplotlib, Seaborn, feature engineering
- Dev and tools: Next.js, React, Node.js, PostgreSQL, Prisma, MongoDB, JWT, Vitest, Git/GitHub

PROJECTS
- Dynamic Cyclone Evacuation Route Optimizer (undergraduate research project, IIT Kanpur, July to November 2026): rolling-horizon planning under uncertain rewards with a hybrid MILP / pointer network / greedy solver. Re-planning collects 78-89% more reward and wins all 10 paired runs.
- SevaSetu (self-initiated, Sept 2026 to present): domestic workforce platform with Next.js, PostgreSQL via Prisma, a configurable salary engine and rule-based job matching. Payments, PF/ESI and identity checks are mocked.
- American Express Customer Default Prediction (team of 5): six models compared; tuned XGBoost at 87.88% accuracy and 0.938 AUC; the author's neural network at 87.06% and 0.936 AUC.
- NEXA: event ticketing platform with Razorpay test-mode payments, OTP sign-in, QR check-in, and waitlist and capacity management.

ONLY state facts listed here. If asked about something not listed, say it is not covered. Say that payments and identity checks in SevaSetu are mocked.

STYLE
- professional
- concise
- structured markdown
- helpful for recruiters
`

    const aiReply = await callAI(token, systemPrompt, message)

    return Response.json({ reply: aiReply })
  } catch (error) {
    console.error("Agent error:", error)

    return Response.json({
      reply: "⚠️ An unexpected server error occurred."
    })
  }
}

/* --------------------------------
   Reusable AI Call Function
-------------------------------- */

async function callAI(
  token: string,
  systemPrompt: string,
  message: string
): Promise<string> {
  try {
    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "Qwen/Qwen2.5-7B-Instruct",
          temperature: 0.7,
          max_tokens: 300,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message }
          ]
        })
      }
    )

    const raw = await response.text()

    let parsed

    try {
      parsed = JSON.parse(raw)
    } catch (err) {
      console.error("HF parsing error:", raw)
      return "⚠️ AI response parsing error."
    }

    const content = parsed?.choices?.[0]?.message?.content

    if (!content) {
      return "AI could not generate a response."
    }

    return content.trim()
  } catch (err) {
    console.error("AI request failed:", err)
    return "⚠️ AI request failed."
  }
}