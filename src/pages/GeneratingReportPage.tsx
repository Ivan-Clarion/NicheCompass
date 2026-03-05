import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { doc, setDoc, serverTimestamp, collection } from 'firebase/firestore';
import { db } from '../firebase';
import { ArrowLeft, Lightbulb, Search, X } from 'lucide-react';

const GeneratingReportPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const { targetNiche, location: targetLocation, outputType, businessDescription } = location.state || {};

  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  const loadingSteps = [
    'Crawling local forums and social media...',
    `Analyzing customer pain points in ${targetLocation}...`,
    'Identifying market gaps & opportunities...',
    'Compiling your final report...'
  ];

  useEffect(() => {
    if (!targetNiche || !targetLocation || !outputType) {
      navigate('/');
      return;
    }

    const generateReport = async () => {
      try {
        console.log('Starting report generation...');
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error('Gemini API key not found');
        }
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        // Step 1: Generate simulated social media data
        setStep(0); // Crawling step
        console.log('Generating simulated social media data...');

        const socialMediaPrompt = `
          You are a market research simulator. Generate a raw text dump of at least 15-20 simulated social media posts, forum comments, and reviews from people in "${targetLocation}" discussing their frustrations and problems related to "${targetNiche}".
          The content should be diverse, reflecting a range of experiences, and sound like real people.
          Include a mix of platforms (e.g., Facebook, Twitter, Reddit, local forums).
          The output should be just the raw text, with each post/comment on a new line, like a scraped text file. Do not add any other formatting, titles, or explanation.
        `;

        const socialMediaResult = await model.generateContent(socialMediaPrompt);
        const simulatedSocialMediaData = await socialMediaResult.response.text();
        console.log('Simulated social media data generated.');

        // Step 2: Generate the final report using the simulated data
        setStep(1); // Analyzing step
        console.log('Generating final report from simulated data...');

        const finalReportPrompt = `
          You are a business analyst creating a market gap report.
          Analyze the local market for a new business in the "${targetNiche}" niche in "${targetLocation}".
          The desired output type is "${outputType}".
          ${businessDescription ? `The business is described as: "${businessDescription}"` : ''}

          To inform your analysis, here is a collection of simulated social media posts and comments from local residents, representing real user frustrations:
          ---
          ${simulatedSocialMediaData}
          ---

          Based on your analysis of the market and **specifically using the provided social media data to derive the userPainPoints**, provide a JSON object with the following structure:
          {
            "businessIdea": {
              "name": "...",
              "description": "..."
            },
            "userPainPoints": [
              {
                "painPoint": "<A specific problem directly quoted or summarized from the simulated data>",
                "solution": "<A solution that directly addresses this pain point>"
              }
            ],
            "competitorAnalysis": [
              {
                "name": "...",
                "businessModel": "...",
                "coreStrength": "...",
                "weakness": "...",
                "marketPositioning": "..."
              }
            ],
            "recommendedActionPlan": [
              {
                "step": "...",
                "details": "..."
              }
            ]
          }
        `;
        
        setStep(2); // Identifying Gaps
        const result = await model.generateContent(finalReportPrompt);
        const response = await result.response;
        let text = await response.text();
        console.log('AI Response:', text);

        // Clean the response to ensure it's valid JSON
        text = text.replace(/^```json\n/, '').replace(/\n```$/, '');
        const jsonStartIndex = text.indexOf('{');
        const jsonEndIndex = text.lastIndexOf('}');

        if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
          text = text.substring(jsonStartIndex, jsonEndIndex + 1);
        } else {
          throw new Error('Could not find a valid JSON object in the response.');
        }
        
        let data;
        try {
          data = JSON.parse(text);
          console.log('Parsed JSON data:', data);
        } catch (jsonError) {
          console.error('JSON Parsing Error:', jsonError);
          throw new Error('Failed to parse AI response as JSON.');
        }
        
        setStep(3); // Compiling report
        const newReportRef = doc(collection(db, "reports"));
        console.log('Saving data to Firestore...');
        await setDoc(newReportRef, { ...data, createdAt: serverTimestamp(), targetNiche, targetLocation, outputType, businessDescription, id: newReportRef.id });
        console.log('Data saved to Firestore. Navigating to report page...');

        navigate(`/report/${newReportRef.id}`);
      } catch (err) {
        setError('Failed to generate report. Please try again.');
        console.error('Error during report generation:', err);
      }
    };

    generateReport();

    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 800);

    // This effect handles step changes based on AI progress, so manual step updates are for visual feedback
    const stepInterval = setInterval(() => {
        setStep(prev => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 3000); // Adjust timing as needed

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };

  }, [targetNiche, targetLocation, outputType, businessDescription, navigate]);

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-between h-screen bg-gray-50 p-6">
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between">
        <button onClick={handleCancel} className="p-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-xl font-bold">Generating Report</h1>
        <div className="w-8"></div>
      </div>

      <div className="flex flex-col items-center text-center px-6">
        <div className="bg-pink-100/50 border border-pink-200/50 rounded-2xl p-8 md:p-12 shadow-lg max-w-md w-full">
          <div className="bg-pink-500/20 rounded-full p-4 inline-block mb-6">
            <Lightbulb className="w-8 h-8 text-pink-600" />
          </div>
          <h2 className="text-2xl font-bold mb-3">{loadingSteps[step]?.split(':')[0]}</h2>
          <p className="text-gray-600 mb-6">{loadingSteps[step]?.split(': ')[1] || ''}</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
            <div className="bg-pink-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="bg-white border border-gray-200/80 rounded-full p-2 flex items-center justify-center text-sm">
            <Search className="w-4 h-4 text-gray-500 mr-2" />
            <span>{step === 0 ? 'Crawling data...' : 'Analyzing insights...'}</span>
          </div>
        </div>

        <div className="w-full max-w-md mt-8">
          <div className="bg-gray-200 rounded-2xl w-full h-48 animate-pulse"></div>
        </div>
      </div>

      <button onClick={handleCancel} className="bg-white border border-gray-300/80 rounded-full px-6 py-3 font-bold text-gray-700 hover:bg-gray-100/80 flex items-center gap-2">
        <X className="w-5 h-5" />
        Cancel Generation
      </button>

      {error && 
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
            <p>{error}</p>
        </div>
      }
    </div>
  );
};

export default GeneratingReportPage;
