import { Icon, type IconComponent } from './Icon';

export interface EmptyStateProps {
  icon?: IconComponent;
  title: React.ReactNode;
  text?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  text,
  action,
  className,
}: EmptyStateProps): React.JSX.Element {
  return (
    <div className={['tg-empty', className].filter(Boolean).join(' ')}>
      {icon && (
        <span className="tg-empty__icon">
          <Icon icon={icon} size={28} />
        </span>
      )}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}
