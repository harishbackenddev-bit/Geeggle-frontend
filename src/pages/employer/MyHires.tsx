
import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  FileBarChart,
  Layers,
  Search,
  Star,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  ActionMenu,
  Avatar,
  Badge,
  Button,
  Card,
  DonutWithLegend,
  EmptyState,
  NoData,
  PageLoader,
  StatusBadge,
  Tabs,
} from "@/components/ui";

import { PageBanner, Panel, QuickActionList } from "@/components/common";
import ReviewModal from "@/components/forms/ReviewModal";
import { useFetch } from "@/hooks/useFetch";
import { employerApi } from "@/services";
import { formatDate } from "@/lib/utils";

const MyHires = () => {
  const [tab, setTab] = useState("Active Work");
  const [reviewing, setReviewing] = useState<any>(null);

  const { data, loading, reload } = useFetch<any>(
    () => employerApi.hires({ tab }),
    [tab]
  );

  const o = data?.overview || {
    total: 0,
    active: 0,
    upcoming: 0,
    completed: 0,
  };

  const toggleMilestone = async (h: any, i: number) => {
    const milestones = h.milestones.map((m: any, j: number) =>
      j === i
        ? {
            ...m,
            status:
              m.status === "Completed" ? "Pending" : "Completed",
          }
        : m
    );

    await employerApi.updateHire(h._id, { milestones });
    reload();
  };

  return (
    <div className="stack">
      <PageBanner
        title="My Hires & Work"
        subtitle="Manage your hired talent, track progress, and handle payments in one place."
      />

      <div className="split split--side">
        <Card>
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              {
                key: "Active Work",
                label: "Active Work",
                count: o.active,
              },
              {
                key: "Upcoming",
                label: "Upcoming",
                count: o.upcoming,
              },
              {
                key: "Completed",
                label: "Completed",
                count: o.completed,
              },
              {
                key: "All Hires",
                label: "All Hires",
              },
            ]}
          />

          {loading && !data ? (
            <PageLoader />
          ) : !data?.data?.length ? (
            <div className="spaced-top">
              <EmptyState
                title="No hires here yet"
                text="When you hire talent from applications, they'll appear here."
              />
            </div>
          ) : (
            <div className="hire-list">
              {data.data.map((h: any) => (
                <div key={h._id} className="hire">
                  <div className="hire__top">
                    <Avatar
                      src={h.talent?.avatar}
                      name={h.talent?.fullName}
                      size={52}
                    />

                    <div className="hire__main">
                      <b className="hire__name">
                        {h.talent?.fullName}
                      </b>

                      <div className="ui-muted-soft">
                        {h.talent?.headline}
                      </div>

                      <div className="hire__meta">
                        <span>Job: {h.title}</span>

                        <span>
                          Hired: {formatDate(h.hiredAt)}
                        </span>

                        {h.review && (
                          <span className="hire__review">
                            <Star
                              size={14}
                              fill="currentColor"
                            />
                            {h.review.rating}/5 reviewed
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="hire__amount">
                      <b>
                        ${h.amount.toLocaleString()}
                      </b>
                      <span>({h.priceType})</span>
                    </div>

                    <StatusBadge status={h.status} />

                    <ActionMenu
                      actions={[
                        ...(h.status !== "Upcoming" &&
                        h.status !== "Cancelled"
                          ? [
                              {
                                label: h.review
                                  ? "Edit review"
                                  : "Write a review",
                                onClick: () =>
                                  setReviewing(h),
                              },
                            ]
                          : []),

                        {
                          label: "Mark completed",
                          onClick: async () => {
                            await employerApi.updateHire(
                              h._id,
                              { status: "Completed" }
                            );
                            toast.success("Marked completed");
                            reload();
                          },
                        },
                      ]}
                    />
                  </div>

                  {h.milestones?.length > 0 ? (
                    <div className="hire__bottom">
                      <span className="hire__label">
                        Milestones (
                        {
                          h.milestones.filter(
                            (m: any) =>
                              m.status === "Completed"
                          ).length
                        }
                        /{h.milestones.length})
                      </span>

                      <div className="hire__milestones">
                        {h.milestones.map(
                          (m: any, i: number) => (
                            <button
                              type="button"
                              key={i}
                              onClick={() =>
                                toggleMilestone(h, i)
                              }
                            >
                              <Badge
                                tone={
                                  m.status === "Completed"
                                    ? "green"
                                    : "gray"
                                }
                              >
                                {m.status === "Completed"
                                  ? "✓ "
                                  : ""}
                                {m.title}
                              </Badge>
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="hire__bottom hire__stats">
                      <span>
                        <Clock size={16} />
                        {h.hoursLogged} hrs logged
                      </span>

                      <span>
                        This week:{" "}
                        <b>{h.hoursThisWeek} hrs</b>
                      </span>

                      <span>
                        Total: <b>${h.totalPaid}</b>
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="stack">
          <Panel title="Work Overview">
            <DonutWithLegend
              label="Total Hires"
              total={o.total}
              slices={[
                {
                  label: "Active Work",
                  value: o.active,
                  color: "#16a34a",
                },
                {
                  label: "Upcoming",
                  value: o.upcoming,
                  color: "#4ade80",
                },
                {
                  label: "Completed",
                  value: o.completed,
                  color: "#86efac",
                },
              ]}
            />
          </Panel>

          <Panel title="Quick Actions">
            <QuickActionList
              items={[
                {
                  label: "Post a New Job",
                  to: "/employer/post-job",
                  icon: <Layers size={16} />,
                },
                {
                  label: "Find Talent",
                  to: "/talent",
                  icon: <Search size={16} />,
                },
                {
                  label: "Manage Payments",
                  to: "/settings?tab=billing",
                  icon: <CreditCard size={16} />,
                },
                {
                  label: "Work Reports",
                  to: "/employer/hires",
                  icon: <FileBarChart size={16} />,
                },
              ]}
            />
          </Panel>

          <Panel
            title="Recently Completed"
            link="/employer/hires"
          >
            {data?.recentlyCompleted?.map((h: any) => (
              <div
                key={h._id}
                className="list-row list-row--compact"
              >
                <CheckCircle2
                  size={20}
                  className="ui-accent"
                />

                <div className="list-row__main">
                  <b>{h.title}</b>

                  <div className="ui-muted-soft list-row__small">
                    by {h.talent?.fullName}
                  </div>
                </div>
              </div>
            ))}

            {!data?.recentlyCompleted?.length && (
              <NoData text="Nothing completed yet." />
            )}
          </Panel>
        </div>
      </div>

      <ReviewModal
        open={!!reviewing}
        hire={reviewing}
        onClose={() => setReviewing(null)}
        onDone={reload}
      />
    </div>
  );
};

export default MyHires;
