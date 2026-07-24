export type TabType = 'diagnostic' | 'verifier' | 'solutions' | 'directory' | 'ai-chat';

export interface DiagnosticQuestion {
  id: string;
  title: string;
  description: string;
  options: {
    label: string;
    nextQuestionId?: string;
    resultId?: string;
  }[];
}

export interface DiagnosticResult {
  id: string;
  title: string;
  severity: 'high' | 'medium' | 'info';
  cause: string;
  steps: string[];
  androidSteps?: string[];
  iosSteps?: string[];
}

export interface ContactInfo {
  type: 'call_center' | 'whatsapp' | 'website' | 'email' | 'instagram' | 'twitter';
  name: string;
  value: string;
  status: 'official' | 'scam' | 'suspicious';
  notes: string;
}

export interface VerificationResult {
  status: 'OFFICIAL' | 'SCAM' | 'SUSPICIOUS' | 'UNKNOWN';
  query: string;
  message: string;
  details: string;
  action: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
