'use client';

import { useEffect } from 'react';

export default function WebMcpTools() {
  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !navigator.modelContext ||
      typeof navigator.modelContext.registerTool !== 'function'
    ) {
      return;
    }

    const tools = [
      {
        name: 'list_campaign_services',
        description:
          'Fetch the list of Clearby Political campaign services, work portfolio, and contact details.',
        inputSchema: {
          type: 'object',
          properties: {
            resource: {
              type: 'string',
              enum: ['all', 'services', 'work', 'clients', 'contact'],
              description: 'Which resource to retrieve from the Clearby Political API.',
            },
          },
        },
        execute: async ({ resource = 'services' } = {}) => {
          const res = await fetch(`/api?resource=${encodeURIComponent(resource)}`);
          if (!res.ok) throw new Error('Failed to fetch Clearby Political data.');
          return res.json();
        },
      },
      {
        name: 'submit_campaign_enquiry',
        description:
          'Submit a political campaign consultation enquiry to Clearby Political.',
        inputSchema: {
          type: 'object',
          required: ['name', 'phone'],
          properties: {
            name: { type: 'string', description: 'Full name of the candidate or coordinator.' },
            phone: { type: 'string', description: 'Phone number with country code.' },
            constituency: { type: 'string', description: 'Election type and constituency name.' },
            service: { type: 'string', description: 'Campaign service of interest.' },
            language: {
              type: 'string',
              enum: ['Marathi', 'Hindi', 'English'],
              description: 'Preferred language for consultation.',
            },
            message: { type: 'string', description: 'Campaign goals and timeline.' },
          },
        },
        execute: async (input) => {
          const res = await fetch('/api/enquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...input,
              sourcePath: typeof window !== 'undefined' ? window.location.pathname : '/',
            }),
          });
          return res.json();
        },
      },
    ];

    const registered = [];
    for (const tool of tools) {
      try {
        navigator.modelContext.registerTool(tool);
        registered.push(tool.name);
      } catch {
        // Ignore if already registered or unsupported
      }
    }

    return () => {
      if (typeof navigator.modelContext?.unregisterTool === 'function') {
        for (const name of registered) {
          try {
            navigator.modelContext.unregisterTool(name);
          } catch {
            // Ignore cleanup errors
          }
        }
      }
    };
  }, []);

  return null;
}