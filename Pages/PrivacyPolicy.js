import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-transparent p-6 text-slate-200">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg">
                <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
        </div>

        <Card className="tech-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-yellow-400" />
              <span>Legal Notice: Placeholder Content</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert prose-slate max-w-none text-slate-300">
            <p className="text-yellow-400 font-bold">
              IMPORTANT: This is a template and not a legally binding document. You must consult with a legal professional to create a Privacy Policy that complies with regulations like GDPR, CCPA, etc.
            </p>
            
            <h2>1. Data We Collect</h2>
            <p>We collect information you provide to us directly, such as your name and email when you register. We also collect data related to your usage of the application, including projects, prompts, and generated content, to provide and improve our services.</p>
            
            <h2>2. How We Use Your Data</h2>
            <p>Your data is used to operate, maintain, and provide you with the features and functionality of the application. We may use usage data to train our AI models, but we will make reasonable efforts to anonymize it. We will not sell your personal data to third parties.</p>
            
            <h2>3. Data Security</h2>
            <p>We implement reasonable security measures to protect your information. However, no security system is impenetrable, and we cannot guarantee the absolute security of your data.</p>
            
            <h2>4. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have rights to access, correct, or delete your personal data. Please contact us to make such a request.</p>

            <h2>5. Third-Party Services</h2>
            <p>We use third-party services for authentication (e.g., Google) and potentially other functionalities. Their use of your information is governed by their own privacy policies.</p>
            
            <p className="mt-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <Link to={createPageUrl("Dashboard")} className="text-cyan-400 hover:underline mt-6 block">
              &larr; Back to Dashboard
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}