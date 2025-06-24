
import React, { useState } from 'react';
import { StreamingButton } from './ui/streaming-button';
import {
  WatchNowButton,
  PlayMovieButton,
  RegisterButton,
  DownloadButton,
  StartWatchingButton,
  NewReleaseButton,
  ContinueWatchingButton,
  ConfirmButton,
  SignInButton,
  MyProfileButton,
  VIPAccessButton,
  PremiumButton,
  BackButton,
  MoreInfoButton,
  CommentButton
} from './ui/action-buttons';

const ButtonShowcase = () => {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  const setLoading = (buttonId: string, loading: boolean) => {
    setLoadingStates(prev => ({ ...prev, [buttonId]: loading }));
    if (loading) {
      setTimeout(() => setLoadingStates(prev => ({ ...prev, [buttonId]: false })), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">UzKino Button Showcase</h1>
        
        {/* Primary Action Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-red-400">🔴 Primary Action Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <WatchNowButton 
              loading={loadingStates.watch}
              onClick={() => setLoading('watch', true)}
            />
            <PlayMovieButton 
              loading={loadingStates.play}
              onClick={() => setLoading('play', true)}
            />
            <RegisterButton 
              loading={loadingStates.register}
              onClick={() => setLoading('register', true)}
            />
          </div>
        </section>

        {/* Orange Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-orange-400">🟠 Download & New Release</h2>
          <div className="flex flex-wrap gap-4">
            <DownloadButton 
              loading={loadingStates.download}
              onClick={() => setLoading('download', true)}
            />
            <StartWatchingButton 
              loading={loadingStates.start}
              onClick={() => setLoading('start', true)}
            />
            <NewReleaseButton />
          </div>
        </section>

        {/* Green Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-400">🟢 Continue & Confirm</h2>
          <div className="flex flex-wrap gap-4">
            <ContinueWatchingButton 
              loading={loadingStates.continue}
              onClick={() => setLoading('continue', true)}
            />
            <ConfirmButton 
              loading={loadingStates.confirm}
              onClick={() => setLoading('confirm', true)}
            />
          </div>
        </section>

        {/* Blue Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-blue-400">🔵 User Account</h2>
          <div className="flex flex-wrap gap-4">
            <SignInButton 
              loading={loadingStates.signin}
              onClick={() => setLoading('signin', true)}
            />
            <MyProfileButton />
          </div>
        </section>

        {/* Purple Premium Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-purple-400">🟣 Premium Access</h2>
          <div className="flex flex-wrap gap-4">
            <VIPAccessButton 
              loading={loadingStates.vip}
              onClick={() => setLoading('vip', true)}
            />
            <PremiumButton />
          </div>
        </section>

        {/* Secondary Buttons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-slate-400">⚪ Secondary Actions</h2>
          <div className="flex flex-wrap gap-4">
            <BackButton />
            <MoreInfoButton />
            <CommentButton />
          </div>
        </section>

        {/* Size Variants */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">📏 Size Variants</h2>
          <div className="flex flex-wrap items-center gap-4">
            <StreamingButton variant="red" size="sm">Small</StreamingButton>
            <StreamingButton variant="red" size="default">Default</StreamingButton>
            <StreamingButton variant="red" size="lg">Large</StreamingButton>
            <StreamingButton variant="red" size="xl">Extra Large</StreamingButton>
          </div>
        </section>

        {/* Gradient Variants */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">✨ Gradient Effects</h2>
          <div className="flex flex-wrap gap-4">
            <StreamingButton variant="red-gradient" size="lg">Red Gradient</StreamingButton>
            <StreamingButton variant="orange-gradient" size="lg">Orange Gradient</StreamingButton>
            <StreamingButton variant="purple-gradient" size="lg">Purple Gradient</StreamingButton>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ButtonShowcase;
