import { NextResponse } from 'next/server';
import { generateDashboardConfig } from '@mystique/ai';
import { DashboardConfigSchema } from '@mystique/core';

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body: unknown = await request.json();
    const { prompt } = body as { prompt?: string };

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Missing required field: prompt' },
        { status: 400 },
      );
    }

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
