import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandling, successResponse } from '@/lib/api-utils';

async function healthCheckHandler(request: NextRequest) {
  const timestamp = new Date().toISOString();
  
  const healthData = {
    status: 'healthy',
    timestamp,
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime(),
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
    },
    services: {
      api: 'operational',
      database: 'pending', // Will be updated when DB is connected
    }
  };

  return successResponse(healthData, 'API is healthy');
}

export const GET = withErrorHandling(healthCheckHandler);
