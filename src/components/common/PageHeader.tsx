interface PageHeaderProps { title: string; description?: string; action?: React.ReactNode; }

export const PageHeader = ({ title, description, action }: PageHeaderProps) => (
  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);
