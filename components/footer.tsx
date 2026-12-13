export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container flex flex-col items-center gap-4 py-6 md:h-16 md:flex-row md:justify-between md:py-0">
        <div className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          © {new Date().getFullYear()} Ian Czerkis. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

