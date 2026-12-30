import { ReactNode } from "react";

export type SinglePostProps = {
    id: number;
    messageTo: string;
    message: string;
    timestamp: number;
    likes: number;
    shares: number;
    liked: boolean;
    messageStatus: string;
    // moderator's New Year choice; null/undefined means automatic
    newYearEdition?: boolean | null;
    className?: string;
    disabled?: boolean;
    // defaults to off while a post awaits moderation; also off for the unsent confirmation preview
    showDelivered?: boolean;
};

export type PostsListProps = {
    posts: SinglePostProps[];
};

export type PostListsProps = {
    posts: PostsListProps["posts"];
    fetchNextPage: () => void;
    hasNextPage: boolean;
    loading: boolean;
    isInitialLoading: boolean;
};

export type DialogProps = {
    open: boolean;
    onClose?: () => void;
    children: ReactNode;
    className?: string;
};

export type SubmitDialogProps = {
    isModalOpen: boolean;
    setIsModalOpen: (isOpen: boolean) => void;
    messageTo: string;
    message: string;
    // resolves with the created message id, rejects on failure
    onSubmit: () => Promise<string>;
};

export type LayoutProps = {
    particlesComponent?: React.ReactNode;
    resetHomeKey?: () => void;
};

export type WarningBadgeProps ={
    text: string;
    icon: string;
    className?: string;
    altText?: string;
    compact?: boolean;
};

export type BurgerMenuProps = {
    className?: string;
};

export type BurgerMenuDialogProps = {
    setMenuOpen: (isOpen: boolean) => void;
};

export type NavbarProps = {
    resetHomeKey?: () => void;
};

export type PostButtonProps = {
    className: string;
    onClick?: () => void;
};

export type ThemeSwitcherProps = {
    className?: string;
};

export type GamesProps ={
    onClick: () => void;
}