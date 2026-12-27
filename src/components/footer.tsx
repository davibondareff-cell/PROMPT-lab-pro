export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="px-6 h-16 flex items-center justify-between">
        <p className="text-xs text-muted-foreground font-medium">
          &copy; {new Date().getFullYear()} PromptVault. Biblioteca curada de prompts IA.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-xs text-muted-foreground hover:text-primary">Términos</a>
          <a href="#" className="text-xs text-muted-foreground hover:text-primary">Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
