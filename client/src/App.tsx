import React, { Suspense, lazy } from "react";
import { Router, Route, Switch } from "wouter";
import { UnifiedHeader } from "./components/layout/UnifiedHeader";
import { Footer } from "./components/layout/Footer";

const ModernHomepage = lazy(() => import("./pages/modern-homepage"));
const ModernIdeas = lazy(() => import("./pages/modern-ideas"));
const ModernGrants = lazy(() => import("./pages/modern-grants"));
const ModernDashboard = lazy(() => import("./pages/modern-dashboard"));
const BusinessPlan = lazy(() => import("./pages/business-plan"));
const Patents = lazy(() => import("./pages/patents"));
const Review = lazy(() => import("./pages/review"));

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  );
}

export default function App() {
  return (
    <Router base="/zino-search">
      <div className="min-h-screen flex flex-col">
        <UnifiedHeader />
        <div className="flex-1">
          <Suspense fallback={<Loading />}>
            <Switch>
              <Route path="/" component={ModernHomepage} />
              <Route path="/ideas" component={ModernIdeas} />
              <Route path="/grants" component={ModernGrants} />
              <Route path="/modern-dashboard" component={ModernDashboard} />
              <Route path="/business-plan" component={BusinessPlan} />
              <Route path="/patents" component={Patents} />
              <Route path="/review" component={Review} />
              <Route>
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                    <p className="text-gray-600">페이지를 찾을 수 없습니다</p>
                  </div>
                </div>
              </Route>
            </Switch>
          </Suspense>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
