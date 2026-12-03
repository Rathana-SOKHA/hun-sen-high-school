"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { staffMembers } from "@/lib/site-data";
import teacher1Image from "@/assets/staffs/teacher-1.png";
import teacher2Image from "@/assets/staffs/teacher-2.png";
import teacher3Image from "@/assets/staffs/teacher-3.png";
import teacher4Image from "@/assets/staffs/teacher-4.png";
import teacher5Image from "@/assets/staffs/teacher-5.png";
import teacher6Image from "@/assets/staffs/teacher-6.png";
import teacher7Image from "@/assets/staffs/teacher-7.png";

const staffPortraits = [
  teacher1Image,
  teacher2Image,
  teacher3Image,
  teacher4Image,
  teacher5Image,
  teacher6Image,
  teacher7Image,
];

type StaffFilter = "all" | "leadership" | "teacher";

const filters: { id: StaffFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "leadership", label: "Leadership" },
  { id: "teacher", label: "Teachers" },
];

const directoryStaff = staffMembers.slice(1);
const filterCounts: Record<StaffFilter, number> = {
  all: directoryStaff.length,
  leadership: directoryStaff.filter((staff) => staff.role.toLowerCase() !== "teacher").length,
  teacher: directoryStaff.filter((staff) => staff.role.toLowerCase() === "teacher").length,
};

export function StaffDirectory() {
  const [activeFilter, setActiveFilter] = useState<StaffFilter>("all");
  const [search, setSearch] = useState("");

  const filteredStaff = useMemo(() => {
    const query = search.trim().toLowerCase();
    return directoryStaff.flatMap((staff, index) => {
      const isTeacher = staff.role.toLowerCase() === "teacher";
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "teacher" && isTeacher) ||
        (activeFilter === "leadership" && !isTeacher);
      const matchesSearch = !query || staff.name.toLowerCase().includes(query);

      return matchesFilter && matchesSearch
        ? [{ ...staff, image: staffPortraits[index] }]
        : [];
    });
  }, [activeFilter, search]);

  return (
    <>
      <div className="staff-directory-controls">
        <div className="staff-filter-list" role="group" aria-label="Filter staff by category">
          {filters.map((filter) => (
            <button
              className={`staff-filter${activeFilter === filter.id ? " active" : ""}`}
              key={filter.id}
              type="button"
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label} <span className="staff-filter-count">({filterCounts[filter.id]})</span>
            </button>
          ))}
        </div>
        <label className="staff-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <span className="sr-only">Search staff by name</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name..."
          />
        </label>
      </div>
      {filteredStaff.length ? (
        <div className="staff-grid">
          {filteredStaff.map((staff) => (
            <article className="staff-card teacher-profile-card" key={`${staff.name}-${staff.role}`}>
              <div className="staff-avatar staff-avatar-photo">
                <Image src={staff.image} alt={staff.name} width={110} height={110} unoptimized />
              </div>
              <div>
                <h3>{staff.name}</h3>
                <p>{staff.role}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="staff-directory-empty" role="status">No staff match your search.</p>
      )}
    </>
  );
}
