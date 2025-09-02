import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/modules/shared/components/ui/breadcrumb";
import { cn } from "@/modules/shared/lib";
import { SlashIcon } from "@radix-ui/react-icons";
import React from "react";
import { Link } from "react-router-dom";

interface BreadcrumbsProps {
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
}

export default function Breadcrumbs({ breadcrumbs }: BreadcrumbsProps) {
  return (
    <Breadcrumb className="py-3">
      <BreadcrumbList>
        {breadcrumbs.map((breadcrumb, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem
              className={cn({
                "text-primary": index === breadcrumbs.length - 1,
              })}
            >
              {breadcrumb.href ? (
                <BreadcrumbLink
                  asChild
                  className={
                    index === breadcrumbs.length - 1 ? "text-primary" : ""
                  }
                >
                  <Link to={breadcrumb.href}>{breadcrumb.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage
                  className={
                    index === breadcrumbs.length - 1 ? "text-primary" : ""
                  }
                >
                  {breadcrumb.label}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {index < breadcrumbs.length - 1 && (
              <BreadcrumbSeparator>
                <SlashIcon />
              </BreadcrumbSeparator>
            )}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
