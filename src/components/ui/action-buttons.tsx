
import React from 'react';
import { Play, Download, Eye, User, Crown, ArrowLeft, Info, MessageCircle, Check } from 'lucide-react';
import { StreamingButton } from './streaming-button';

interface ActionButtonProps {
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'default' | 'lg' | 'xl';
}

// Primary Action Buttons
export const WatchNowButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="red-gradient" size="lg" loading={loading} {...props}>
    <Play className="fill-current" />
    Tomosha qilish
  </StreamingButton>
);

export const PlayMovieButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="red" loading={loading} {...props}>
    <Play className="fill-current" />
    Kino boshlash
  </StreamingButton>
);

export const RegisterButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="red" loading={loading} {...props}>
    Ro'yxatdan o'tish
  </StreamingButton>
);

// Orange Buttons
export const DownloadButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="orange" loading={loading} {...props}>
    <Download />
    Yuklab olish
  </StreamingButton>
);

export const StartWatchingButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="orange-gradient" size="lg" loading={loading} {...props}>
    <Eye />
    Boshlash
  </StreamingButton>
);

export const NewReleaseButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="orange" size="sm" loading={loading} {...props}>
    Yangilik
  </StreamingButton>
);

// Green Buttons
export const ContinueWatchingButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="green" loading={loading} {...props}>
    <Play />
    Davom ettirish
  </StreamingButton>
);

export const ConfirmButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="green" loading={loading} {...props}>
    <Check />
    Tasdiqlash
  </StreamingButton>
);

// Blue Buttons
export const SignInButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="blue" loading={loading} {...props}>
    <User />
    Kirish
  </StreamingButton>
);

export const MyProfileButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="blue" variant="outline" loading={loading} {...props}>
    <User />
    Profilim
  </StreamingButton>
);

// Purple Premium Buttons
export const VIPAccessButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="purple-gradient" loading={loading} {...props}>
    <Crown />
    VIP Kirish
  </StreamingButton>
);

export const PremiumButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="purple" loading={loading} {...props}>
    <Crown />
    Premium
  </StreamingButton>
);

// Secondary Buttons
export const BackButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="ghost" loading={loading} {...props}>
    <ArrowLeft />
    Orqaga
  </StreamingButton>
);

export const MoreInfoButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="light" loading={loading} {...props}>
    <Info />
    Batafsil
  </StreamingButton>
);

export const CommentButton = ({ loading, ...props }: ActionButtonProps) => (
  <StreamingButton variant="outline" loading={loading} {...props}>
    <MessageCircle />
    Izoh
  </StreamingButton>
);
