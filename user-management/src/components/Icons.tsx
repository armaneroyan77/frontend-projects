type Props = {
    className?: string
}

const Icon: React.FC<Props & { children: React.ReactNode }> = ({ className = "size-4", children }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
    >
        {children}
    </svg>
)

export const UsersIcon: React.FC<Props> = (props) => (
    <Icon {...props}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.1.8 3.5 2.8 3.5 5.6" />
    </Icon>
)

export const EditIcon: React.FC<Props> = (props) => (
    <Icon {...props}>
        <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1zM14.5 6.5l3 3" />
    </Icon>
)

export const TrashIcon: React.FC<Props> = (props) => (
    <Icon {...props}>
        <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
    </Icon>
)

export const CloseIcon: React.FC<Props> = (props) => (
    <Icon {...props}>
        <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
)
