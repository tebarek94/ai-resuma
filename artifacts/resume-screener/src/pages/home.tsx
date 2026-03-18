import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, User, Sparkles, CheckCircle2, XCircle, AlertCircle, Lightbulb, GraduationCap, Clock, Upload, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/circular-progress";
import { ScanningAnimation } from "@/components/scanning-animation";
import { useScreenResume, Decision, MatchLevel } from "@/hooks/use-screening";

const SAMPLE_JOB = `Senior Frontend Engineer

We are looking for an experienced Frontend Engineer to join our core product team. You will be responsible for building complex user interfaces, optimizing performance, and working closely with design and backend teams.

Required Skills:
- React.js, TypeScript, Next.js
- State management (Redux, Zustand, or TanStack Query)
- CSS frameworks (Tailwind CSS, Styled Components)

Preferred Skills:
- Experience with WebGL or Canvas API
- Node.js backend experience

Experience: 5+ years of frontend development
Education: Bachelor's degree in Computer Science or related field`;

const SAMPLE_CV = `John Doe
Frontend Developer

Summary:
Passionate frontend developer with 4 years of experience building scalable web applications. Strong focus on UI/UX and performance.

Experience:
Frontend Developer | TechCorp (2020 - Present)
- Developed and maintained the main customer portal using React and TypeScript.
- Migrated legacy CSS to Tailwind CSS, reducing bundle size by 30%.
- Implemented data fetching strategy using TanStack Query.

Web Developer | WebSolutions (2018 - 2020)
- Built responsive websites using HTML, CSS, and JavaScript.

Skills:
React, Vue.js, TypeScript, Tailwind CSS, REST APIs, GraphQL, Node.js

Education:
B.S. Software Engineering, University of Technology (2018)`;

function getDecisionProps(decision: Decision) {
  switch (decision) {
    case "SHORTLIST":
      return { label: "Shortlisted", color: "success" as const, icon: CheckCircle2 };
    case "CONSIDER":
      return { label: "Consider", color: "warning" as const, icon: AlertCircle };
    case "REJECT":
      return { label: "Rejected", color: "destructive" as const, icon: XCircle };
  }
}

function getMatchColor(match: MatchLevel) {
  switch (match) {
    case "HIGH": return "text-success bg-success/10 border-success/20";
    case "MEDIUM": return "text-warning bg-warning/10 border-warning/20";
    case "LOW": return "text-destructive bg-destructive/10 border-destructive/20";
  }
}

async function extractTextFromPDF(file: File): Promise<string> {
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.mjs",
    import.meta.url
  ).toString();

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const textParts: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item: any) => ("str" in item ? item.str : ""))
      .join(" ");
    textParts.push(pageText);
  }

  return textParts.join("\n\n").replace(/\s{3,}/g, "  ").trim();
}

export default function Home() {
  const [jobDescription, setJobDescription] = useState("");
  const [candidateCV, setCandidateCV] = useState("");
  const [pdfFileName, setPdfFileName] = useState<string | null>(null);
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: screenResume, data: result, isPending, error, reset } = useScreenResume();

  const handleAnalyze = () => {
    if (!jobDescription.trim() || !candidateCV.trim()) return;
    screenResume({ jobDescription, candidateCV });
  };

  const handleLoadSample = () => {
    setJobDescription(SAMPLE_JOB);
    setCandidateCV(SAMPLE_CV);
    setPdfFileName(null);
    setPdfError(null);
  };

  const handleReset = () => {
    reset();
    setJobDescription("");
    setCandidateCV("");
    setPdfFileName(null);
    setPdfError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setPdfError("Please upload a valid PDF file.");
      return;
    }

    setIsPdfLoading(true);
    setPdfError(null);
    setPdfFileName(file.name);

    try {
      const text = await extractTextFromPDF(file);
      if (!text.trim()) {
        setPdfError("Could not extract text from this PDF. Try copying and pasting the text manually.");
        setPdfFileName(null);
      } else {
        setCandidateCV(text);
      }
    } catch {
      setPdfError("Failed to read PDF. Please paste the CV text manually.");
      setPdfFileName(null);
    } finally {
      setIsPdfLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen pb-20 relative">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground sr-only">
              AI Screener
            </span>
          </div>
          {result && (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Start New Analysis
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <AnimatePresence mode="wait">
          {!result && !isPending && (
            <motion.div
              key="input-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4">
                  Screen resumes with{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                    superhuman speed
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Paste a job description and a candidate's CV below. Our AI will analyze the fit,
                  extract skills, and provide a comprehensive recommendation in seconds.
                </p>
                <div className="mt-6">
                  <Button variant="outline" onClick={handleLoadSample} className="shadow-sm">
                    Load Sample Data
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Job Description Card */}
                <Card className="border-primary/10">
                  <CardHeader>
                    <CardTitle className="flex items-center text-xl">
                      <Briefcase className="w-5 h-5 mr-2 text-primary" />
                      Job Description
                    </CardTitle>
                    <CardDescription>Paste the complete job posting requirements.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="e.g. We are looking for a Senior Software Engineer..."
                      className="h-[350px] resize-none font-mono text-sm"
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                    />
                  </CardContent>
                </Card>

                {/* Candidate CV Card */}
                <Card className="border-accent/10">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center text-xl">
                          <User className="w-5 h-5 mr-2 text-accent" />
                          Candidate CV
                        </CardTitle>
                        <CardDescription>Paste the resume text or upload a PDF.</CardDescription>
                      </div>
                      <div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="application/pdf"
                          className="hidden"
                          onChange={handlePdfUpload}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 shrink-0"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isPdfLoading}
                        >
                          {isPdfLoading ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Reading PDF...
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4" />
                              Upload PDF
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* PDF status indicators */}
                    {pdfFileName && !pdfError && (
                      <div className="flex items-center gap-2 mt-2 text-xs text-success bg-success/10 border border-success/20 px-3 py-1.5 rounded-lg">
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{pdfFileName} — text extracted successfully</span>
                      </div>
                    )}
                    {pdfError && (
                      <div className="flex items-center gap-2 mt-2 text-xs text-destructive bg-destructive/10 border border-destructive/20 px-3 py-1.5 rounded-lg">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{pdfError}</span>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="e.g. John Doe&#10;Experience: 5 years...&#10;&#10;Or upload a PDF above to auto-fill."
                      className="h-[350px] resize-none font-mono text-sm"
                      value={candidateCV}
                      onChange={(e) => {
                        setCandidateCV(e.target.value);
                        if (pdfFileName) setPdfFileName(null);
                      }}
                    />
                  </CardContent>
                </Card>
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-center flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  {error.message}
                </div>
              )}

              <div className="flex justify-center pt-4">
                <Button
                  size="lg"
                  className="w-full md:w-auto min-w-[240px] text-lg group"
                  onClick={handleAnalyze}
                  disabled={!jobDescription.trim() || !candidateCV.trim() || isPdfLoading}
                >
                  <Sparkles className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                  Analyze Candidate Match
                </Button>
              </div>
            </motion.div>
          )}

          {/* Loading State */}
          {isPending && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[60vh] flex items-center justify-center"
            >
              <ScanningAnimation />
            </motion.div>
          )}

          {/* Results Dashboard */}
          {result && !isPending && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, staggerChildren: 0.1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-display font-bold">Analysis Results</h2>
                <Button variant="outline" onClick={handleReset}>New Analysis</Button>
              </div>

              {/* Top Row: Score & Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-card to-muted/20">
                  <CircularProgress
                    value={result.match_score}
                    colorClass={
                      result.match_score >= 80
                        ? "text-success"
                        : result.match_score >= 50
                        ? "text-warning"
                        : "text-destructive"
                    }
                  />
                  <div className="mt-6">
                    {(() => {
                      const dec = getDecisionProps(result.decision);
                      const Icon = dec.icon;
                      return (
                        <Badge variant={dec.color} className="px-4 py-1.5 text-sm uppercase tracking-wider">
                          <Icon className="w-4 h-4 mr-1.5" />
                          {dec.label}
                        </Badge>
                      );
                    })()}
                  </div>
                </Card>

                <Card className="lg:col-span-2 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Sparkles className="w-32 h-32" />
                  </div>
                  <CardHeader>
                    <CardTitle>Executive Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg leading-relaxed text-muted-foreground relative z-10">
                      {result.summary}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-border/50">
                      <div className={`flex items-center px-4 py-2 rounded-lg border ${getMatchColor(result.analysis.experience_match)}`}>
                        <Clock className="w-4 h-4 mr-2 opacity-70" />
                        <span className="text-sm font-semibold">Experience: {result.analysis.experience_match}</span>
                      </div>
                      <div className={`flex items-center px-4 py-2 rounded-lg border ${getMatchColor(result.analysis.education_match)}`}>
                        <GraduationCap className="w-4 h-4 mr-2 opacity-70" />
                        <span className="text-sm font-semibold">Education: {result.analysis.education_match}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Skills Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-3 border-b border-border/50 mb-4">
                    <CardTitle className="text-lg flex items-center">
                      <CheckCircle2 className="w-5 h-5 text-success mr-2" />
                      Matched Skills ({result.analysis.matched_skills.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {result.analysis.matched_skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {result.analysis.matched_skills.map((skill, i) => (
                          <Badge key={i} variant="success" className="bg-success/15 border-success/30 font-medium">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm italic">No matching skills found.</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3 border-b border-border/50 mb-4">
                    <CardTitle className="text-lg flex items-center">
                      <XCircle className="w-5 h-5 text-destructive mr-2" />
                      Missing Skills ({result.analysis.missing_skills.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {result.analysis.missing_skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {result.analysis.missing_skills.map((skill, i) => (
                          <Badge key={i} variant="destructive" className="bg-destructive/15 border-destructive/30 font-medium">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm italic">Candidate meets all identified skill requirements.</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lightbulb className="w-5 h-5 text-accent mr-2" />
                    Recommendations
                  </CardTitle>
                  <CardDescription>Actionable insights for the hiring team or candidate.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start bg-muted/30 p-4 rounded-xl">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                          {i + 1}
                        </div>
                        <p className="text-foreground">{rec}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
