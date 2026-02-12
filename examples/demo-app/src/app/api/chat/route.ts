import { NextResponse } from 'next/server';
import { streamDashboardConfig, generateDashboardConfig } from '@mystique/ai';
import { DashboardConfigSchema } from '@mystique/core';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json();
    const { prompt, stream: useStream } = body as {
      prompt?: string;
      stream?: boolean;
    };

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Missing required field: prompt' },
        { status: 400 },
      );
    }

    if (useStream) {
      const result = await streamDashboardConfig(prompt);
      return result.toTextStreamResponse();
    }

    // Fallback: non-streaming path (backwards compatible)
    const config = await generateDashboardConfig(prompt);
    const validated = DashboardConfigSchema.parse(config);
    return NextResponse.json({ config: validated });
  } catch (error) {
    return NextResponse.json(
      { error: `Failed to generate dashboard: ${error}` },
      { status: 500 },
    );
  }
}
