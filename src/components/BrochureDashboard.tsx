"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function BrochureDashboard() {
  return (
    <section className="py-24 px-6 bg-background text-foreground overflow-hidden relative border-t border-border/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-headline mb-6 text-primary">Total Agency Oversight</h2>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto mb-8">Every decision backed by real data. Monitor your growth with surgical precision.</p>
        </div>

        <div className="reveal">
          <Card className="bg-background border-border/10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)]">
            <CardContent className="p-0">
              <div className="w-full aspect-[4/5] sm:aspect-video md:aspect-[21/9] bg-muted p-4 sm:p-6 md:p-12 relative overflow-hidden flex items-center justify-center">
                {/* Mock Dashboard UI - Scaled for mobile */}
                <div className="grid grid-cols-12 gap-6 h-full w-full max-w-5xl mx-auto opacity-50 sm:opacity-100">
                  <div className="col-span-3 space-y-6 hidden lg:block">
                    <div className="h-12 w-full bg-border/5 rounded-xl" />
                    <div className="space-y-4">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-4 w-full bg-border/10 rounded" />
                      ))}
                    </div>
                  </div>

                  <div className="col-span-12 lg:col-span-9 space-y-8">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="h-6 w-48 bg-border/10 rounded-lg" />
                        <div className="h-4 w-32 bg-border/5 rounded-lg" />
                      </div>
                      <Badge variant="outline" className="text-secondary border-secondary/20 bg-secondary/5">Live Analytics</Badge>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                      <div className="h-32 bg-background border border-border/10 rounded-3xl p-6 shadow-sm">
                        <div className="h-4 w-20 bg-muted rounded mb-4" />
                        <div className="h-8 w-24 bg-border/10 rounded" />
                      </div>
                      <div className="h-32 bg-background border border-border/10 rounded-3xl p-6 shadow-sm">
                        <div className="h-4 w-20 bg-muted rounded mb-4" />
                        <div className="h-8 w-24 bg-border/10 rounded" />
                      </div>
                      <div className="h-32 bg-background border border-border/10 rounded-3xl p-6 shadow-sm">
                        <div className="h-4 w-20 bg-muted rounded mb-4" />
                        <div className="h-8 w-24 bg-border/10 rounded" />
                      </div>
                    </div>

                    <div className="flex-1 bg-background border border-border/10 rounded-[2rem] p-8 min-h-[200px] shadow-sm">
                      <div className="flex justify-between items-center mb-10">
                        <div className="h-6 w-40 bg-muted rounded" />
                        <div className="flex space-x-2">
                          <div className="w-8 h-4 bg-primary rounded" />
                          <div className="w-8 h-4 bg-secondary rounded" />
                        </div>
                      </div>
                      <div className="flex items-end space-x-4 h-32">
                        {[40, 60, 45, 90, 70, 100, 80, 55].map((h, i) => (
                          <div key={i} className="flex-1 bg-secondary/20 rounded-t-lg transition-all duration-1000" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating tags */}
                <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 pointer-events-none p-6">
                  <div className="px-4 py-2 md:px-6 md:py-3 bg-primary text-primary-foreground rounded-full text-[10px] md:text-xs font-bold shadow-2xl animate-bounce">Revenue Tracking</div>
                  <div className="px-4 py-2 md:px-6 md:py-3 bg-secondary text-secondary-foreground rounded-full text-[10px] md:text-xs font-bold shadow-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>Growth Monitoring</div>
                  <div className="px-4 py-2 md:px-6 md:py-3 bg-background text-primary border border-border/10 rounded-full text-[10px] md:text-xs font-bold shadow-2xl animate-bounce" style={{ animationDelay: '0.4s' }}>Property Management</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}