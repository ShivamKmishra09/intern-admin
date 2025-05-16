import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeatureTabsProps } from "@/constraints/types/sandbox";
import FeatureList from "./FeatureList";

const FeatureTabs: React.FC<FeatureTabsProps> = ({
  features,
  onFeatureClick,
}) => {
  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList>
        <TabsTrigger value="all">All Features</TabsTrigger>
        <TabsTrigger value="experimental">Experimental</TabsTrigger>
        <TabsTrigger value="in-progress">In Progress</TabsTrigger>
        <TabsTrigger value="demo">Demo Ready</TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="mt-6">
        <FeatureList features={features} onFeatureClick={onFeatureClick} />
      </TabsContent>

      <TabsContent value="experimental" className="mt-6">
        <FeatureList
          features={features}
          filter="experimental"
          onFeatureClick={onFeatureClick}
        />
      </TabsContent>

      <TabsContent value="in-progress" className="mt-6">
        <FeatureList
          features={features}
          filter="in-progress"
          onFeatureClick={onFeatureClick}
        />
      </TabsContent>

      <TabsContent value="demo" className="mt-6">
        <FeatureList
          features={features}
          filter="demo"
          onFeatureClick={onFeatureClick}
        />
      </TabsContent>
    </Tabs>
  );
};

export default FeatureTabs;
