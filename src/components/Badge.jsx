const map = {
  active:   "bg-success/10 text-success border-success/20",
  inactive: "bg-muted/10 text-muted border-muted/20",
  error:    "bg-danger/10 text-danger border-danger/20",
  ok:       "bg-success/10 text-success border-success/20",
  degraded: "bg-warning/10 text-warning border-warning/20",
  down:     "bg-danger/10 text-danger border-danger/20",
};
export default function Badge({ status }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${map[status] ?? map.inactive}`}>
      {status}
    </span>
  );
}
