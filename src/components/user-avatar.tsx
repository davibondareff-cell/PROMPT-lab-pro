import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { User } from "@/lib/types"

interface UserAvatarProps {
  user: User | null
  className?: string
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
  
  return (
    <Avatar className={className}>
      {/* In a real app, user.avatarUrl would be used here */}
      <AvatarImage src={`https://picsum.photos/seed/${user?.id || 'default'}/100/100`} alt={user?.username} />
      <AvatarFallback>
        {user ? getInitials(user.username) : "U"}
      </AvatarFallback>
    </Avatar>
  )
}
