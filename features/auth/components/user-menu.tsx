"use client";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CaretCircleUpIcon, SignOutIcon } from "@phosphor-icons/react";
import { SIGN_IN_PATH } from "../utils";

const DEFAULT_PLAN = "Free";

export type UserMenuUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export type UserMenuTriggerVariant = "compact" | "profile";

type UserMenuProps = {
  user: UserMenuUser;
  /** `compact` — avatar-only trigger; `profile` — avatar + name in the trigger. */
  variant?: UserMenuTriggerVariant;
  plan?: string;
  className?: string;
};

export function getDisplayName(user: UserMenuUser) {
  return user.name?.trim() || user.email?.split("@")[0] || "User";
}

export function getInitials(user: UserMenuUser) {
  const source = user.name?.trim() || user.email || "U";
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

function UserAvatar({
  user,
  size = "default",
}: {
  user: UserMenuUser;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Avatar size={size} className="rounded-none border border-[#262626]">
      {user.image ? (
        <AvatarImage src={user.image} alt={getDisplayName(user)} className="rounded-none" />
      ) : null}
      <AvatarFallback className="rounded-none font-mono text-xs font-bold bg-[#141414] text-[#FAFAFA]">
        {getInitials(user)}
      </AvatarFallback>
    </Avatar>
  );
}

export function UserMenu({
  user,
  variant = "profile",
  plan = DEFAULT_PLAN,
  className,
}: UserMenuProps) {
  const router = useRouter();
  const displayName = getDisplayName(user);

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push(SIGN_IN_PATH);
        },
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === "compact" ? (
          <Button
            variant="ghost"
            size="icon"
            className={cn("rounded-none", className)}
            aria-label="Open account menu"
          >
            <UserAvatar user={user} size="default" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            className={cn("h-10 gap-2 px-2 rounded-none border border-transparent hover:border-[#262626]", className)}
            aria-label="Open account menu"
          >
            <UserAvatar user={user} size="sm" />
            <span className="max-w-32 truncate text-left text-xs font-mono font-medium text-[#FAFAFA]">
              {displayName}
            </span>
            <CaretCircleUpIcon className="size-3.5 text-[#737373]" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-none border border-[#262626] bg-[#0F0F0F] p-1">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="p-0 font-normal">
            <div className="flex items-start gap-2.5 px-3 py-3 border-b border-[#262626]">
              <UserAvatar user={user} />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="truncate text-xs font-bold text-[#FAFAFA]">{displayName}</p>
                {user.email ? (
                  <p className="truncate text-[11px] font-mono text-[#737373]">
                    {user.email}
                  </p>
                ) : null}
                <Badge variant={plan.toLowerCase() === "pro" ? "accent" : "outline"} className="w-fit mt-0.5">
                  {plan} plan
                </Badge>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuGroup className="p-1">
          <DropdownMenuItem
            variant="destructive"
            onClick={handleSignOut}
            className="rounded-none text-xs font-mono font-semibold uppercase tracking-wider cursor-pointer text-destructive focus:bg-destructive/10"
          >
            <SignOutIcon className="size-4 mr-2" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type UserMenuWithSessionProps = Omit<UserMenuProps, "user">;

export function UserMenuWithSession(props: UserMenuWithSessionProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || !session?.user) {
    return null;
  }

  return <UserMenu user={session.user} {...props} />;
}
