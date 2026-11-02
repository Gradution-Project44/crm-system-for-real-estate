import { formatDate } from '../../lib/utils/date';

export function DateDisplay() {
    return (
            <span className="text-sm text-muted-foreground">
                {formatDate(new Date())}
            </span>
    );
}