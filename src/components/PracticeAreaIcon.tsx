import {
  BookOpen,
  Building2,
  Eye,
  FileSpreadsheet,
  FileText,
  Lock,
  Shield,
  UserCheck,
} from 'lucide-react';
import {PracticeAreaItem, PrincipleItem} from '../config/siteConfig';

export function PracticeAreaIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: PracticeAreaItem['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'tributario':
      return <FileSpreadsheet className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'empresarial':
      return <Building2 className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'civil':
      return <FileText className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'penal':
      return <Shield className={className} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function PrincipleIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: PrincipleItem['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'etica':
      return <BookOpen className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'sigilo':
      return <Lock className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'transparencia':
      return <Eye className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'atencao':
      return <UserCheck className={className} strokeWidth={1.5} aria-hidden="true" />;
  }
}
