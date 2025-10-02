import React from "react";
import Card from "./atoms/Card";
import { ICurrentQueuesResponse } from "@/interfaces/queue.interface";
import CurrentQueueDisplay from "./molecules/CurrentQueueDisplay";

interface QueueDisplayBoardProps {
  className?: string;
}

const counters: ICurrentQueuesResponse[] = [
  {
    id: 1,
    isActive: true,
    name: "Counter 1",
    currentQueue: 5,
    status: "CLAIMED",
  },
  {
    id: 2,
    isActive: true,
    name: "Counter 2",
    currentQueue: 8,
    status: "CALLED",
  },
  {
    id: 3,
    isActive: true,
    name: "Counter 3",
    currentQueue: 12,
    status: "SERVED",
  },
];

const QueueDisplayPage: React.FC<QueueDisplayBoardProps> = ({ className }) => {
  const activeCounters = counters.filter(
    (counter: ICurrentQueuesResponse) => counter.isActive === true
  );

  return (
    <div className={className}>
      <Card className="mb-6">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          Papan Informasi Antrian
        </h2>
        <p className="text-center text-gray-600">
          Berikut status antrian yang sedang dilayani pada masing-masing counter
        </p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeCounters.map((counter: ICurrentQueuesResponse) => (
          <CurrentQueueDisplay
            key={counter.id}
            counterName={counter.name || "Counter"}
            queueNumber={counter.currentQueue}
            status={counter.status || "RELEASED"}
          />
        ))}

        {activeCounters.length === 0 && (
          <div className="col-span-full text-center py-10 text-gray-500">
            Tidak Ada Counter Yang Aktif Saat Ini
          </div>
        )}
      </div>
    </div>
  );
};

export default QueueDisplayPage;
