const FooterSection = () => {
  return (
    <footer className="py-16 px-8 md:px-16 lg:px-24 border-t border-border">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <span className="font-heading text-lg font-semibold text-foreground">one.com</span>
          <p className="font-body text-sm text-muted-foreground mt-1">
            Copenhagen, Denmark
          </p>
        </div>
        <p className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()} one.com. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
