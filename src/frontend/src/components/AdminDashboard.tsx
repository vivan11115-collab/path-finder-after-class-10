import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  careers,
  govtSchemes,
  institutions,
  scholarships,
  vocationalCourses,
} from "../data/content";

type Tab =
  | "careers"
  | "institutions"
  | "scholarships"
  | "schemes"
  | "vocational";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("careers");
  const [search, setSearch] = useState("");

  const datasets: Record<Tab, { id: string; name: string }[]> = {
    careers: careers.map((c) => ({ id: c.id, name: c.name })),
    institutions: institutions.map((i) => ({
      id: i.id,
      name: `${i.name} — ${i.city}`,
    })),
    scholarships: scholarships.map((s) => ({ id: s.id, name: s.name })),
    schemes: govtSchemes.map((s) => ({ id: s.id, name: s.name })),
    vocational: vocationalCourses.map((v) => ({ id: v.id, name: v.name })),
  };

  const filtered = datasets[activeTab].filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="py-16 bg-background" id="admin">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-foreground">
            Admin Dashboard
          </h2>
          <p className="text-muted-foreground text-sm">
            Manage all content for the platform.
          </p>
        </div>

        <Tabs
          defaultValue="careers"
          onValueChange={(v) => {
            setActiveTab(v as Tab);
            setSearch("");
          }}
        >
          <TabsList className="flex flex-wrap gap-1 h-auto mb-6">
            {(
              [
                "careers",
                "institutions",
                "scholarships",
                "schemes",
                "vocational",
              ] as Tab[]
            ).map((t) => (
              <TabsTrigger
                key={t}
                value={t}
                data-ocid={`admin.${t}.tab`}
                className="capitalize"
              >
                {t}
              </TabsTrigger>
            ))}
          </TabsList>

          {(
            [
              "careers",
              "institutions",
              "scholarships",
              "schemes",
              "vocational",
            ] as Tab[]
          ).map((tab) => (
            <TabsContent key={tab} value={tab}>
              <div className="bg-white p-6 rounded-2xl shadow-card">
                <div className="flex gap-3 mb-4">
                  <Input
                    placeholder={`Search ${tab}...`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    data-ocid={`admin.${tab}.search_input`}
                    className="flex-1"
                  />
                  <Button
                    size="sm"
                    className="bg-primary text-white"
                    data-ocid={`admin.${tab}.primary_button`}
                  >
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>

                <div className="space-y-2">
                  {filtered.map((item, i) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg"
                      data-ocid={`admin.${tab}.item.${i + 1}`}
                    >
                      <span className="text-sm font-medium text-foreground">
                        {item.name}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          data-ocid={`admin.${tab}.edit_button`}
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                          data-ocid={`admin.${tab}.delete_button`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {filtered.length === 0 && (
                    <div
                      className="text-center text-muted-foreground py-8 text-sm"
                      data-ocid={`admin.${tab}.empty_state`}
                    >
                      No items found.
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
