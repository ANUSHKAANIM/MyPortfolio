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

    if (!token) {
      console.error("HF_TOKEN missing")
      return Response.json({
        reply: "⚠️ Server configuration error."
      })
    }

    const msg = message.toLowerCase().trim()

    console.log("User message:", msg)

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
B.S. Chemistry undergraduate at IIT Kanpur (expected 2028), working across:
- Machine Learning and Data Science
- Optimization and Reinforcement Learning
- Full-stack software engineering
Currently AI/ML Intern at PolicyBazaar Insurance (June to July 2026). Manager of IIT Kanpur's Outreach Cell (leads 40+ Secretaries).

SKILLS
- Languages: Python, JavaScript, TypeScript, SQL
- ML / AI: PyTorch, scikit-learn, XGBoost, LightGBM, Reinforcement Learning, Pointer Networks
- Optimization: MILP, CPLEX, beam search, Orienteering Problem with Time Windows
- Data: Pandas, NumPy, EDA, feature engineering, time-series forecasting
- Web and tools: Next.js, Node.js, MongoDB, REST APIs, ONNX, Git/GitHub

PROJECTS
- Dynamic Cyclone Evacuation Route Optimizer (UGP, IIT Kanpur): multi-van planner for 20,000 cells and ~250 shelters with a three-tier solver and rolling-horizon replanning.
- PolicyBazaar revenue forecasting: XGBoost monthly forecasts at 8.5% MAPE against a naive baseline.
- American Express Customer Default Prediction: neural network at 87.06% accuracy and 0.936 AUC.
- NEXA: event ticketing platform with Razorpay test-mode payments, OTP sign-in and QR check-in.
- Invosync: invoicing app in a pnpm monorepo with PDF invoices, QR codes and Google OAuth.

ONLY state facts listed here. If asked about something not listed, say it is not covered.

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