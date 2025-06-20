import {
  FeedbackSkeletonItemType,
  FeedbackType,
  InputCellType,
} from "@/constraints/enums/core-enums";
import { useCoreStore } from "@/stores/core-store";
import { CellProps } from "@/constraints/types/form-types";
import { useEffect } from "react";

const MatrixElements = ({ feedbackType }: { feedbackType: FeedbackType }) => {
  const { feedbackSkeletons, populateFeedbackSkeletons } = useCoreStore();
  const feedbackSkeleton = feedbackSkeletons.find(
    (skeleton) => skeleton.type === feedbackType
  );
  useEffect(() => {
    if (!feedbackSkeleton) {
      populateFeedbackSkeletons();
    }
  }, [feedbackSkeleton, populateFeedbackSkeletons]);

  const headers: CellProps[] =
    feedbackSkeleton?.elements
      .filter(
        (element) =>
          element.type === FeedbackSkeletonItemType.NUMBER_RATING ||
          element.type === FeedbackSkeletonItemType.AREA_CHECKBOX ||
          element.type === FeedbackSkeletonItemType.WOW_GROUP
      )
      .map((element) => {
        let inputConfig: CellProps["inputConfig"] = {
          type: InputCellType.STRING,
        };
        switch (element.type) {
          case FeedbackSkeletonItemType.NUMBER_RATING:
            inputConfig = {
              type: InputCellType.NUMBER,
              min: element.rateValues?.[0]?.value || 1,
              max:
                element.rateValues?.[element.rateValues.length - 1]?.value || 5,
            };
            break;
          case FeedbackSkeletonItemType.WOW_GROUP:
            inputConfig = {
              type: InputCellType.DROPDOWN,
              options:
                element?.choices?.map((choice: any) => ({
                  label: choice.text || "",
                  value: choice.value.toString(),
                })) || [],
              placeholder: "Select an option",
            };

            break;
          case FeedbackSkeletonItemType.AREA_CHECKBOX:
            inputConfig = {
              type: InputCellType.DROPDOWN,
              options:
                element?.choices?.map((choice: any) => ({
                  label: choice || "",
                  value: choice,
                })) || [],
              isMultiSelect: true,
              placeholder: element?.title || "Select an option",
            };
            break;
        }

        return {
          value: element.tag?.text || "",
          identifier: element.name,
          backgroundColor: element.tag?.backgroundColor || "",
          color: element.tag?.color || "",
          inputConfig,
        };
      }) || [];

  if (feedbackType === FeedbackType.MANAGER_TO_PEER) {
    headers.push({
      value: "Competency",
      identifier: "competency",
      backgroundColor: "#FF9F431F",
      color: "#FF9F43",
      inputConfig: {
        type: InputCellType.DROPDOWN,
        options:
          feedbackSkeleton?.elements
            ?.find(
              (element) => element.type === FeedbackSkeletonItemType.WOW_GROUP
            )
            ?.competency?.choices?.map((choice: any) => ({
              label: choice.name,
              value: choice.name,
            })) || [],
        placeholder: "Select competencies",
      },
    });
  }

  const commentsHeaders: CellProps[] =
    feedbackSkeleton?.elements
      .filter(
        (element) =>
          element.type === FeedbackSkeletonItemType.NUMBER_RATING ||
          element.type === FeedbackSkeletonItemType.COMMENT
      )
      .map((element) => {
        return {
          value:
            element.type === FeedbackSkeletonItemType.COMMENT
              ? element.title || ""
              : element.tag?.text || "",
          identifier: element.name,
          backgroundColor: element.tag?.backgroundColor || "",
          color: element.tag?.color || "",
        };
      }) || [];

  return {
    headers,
    commentsHeaders,
  };
};

export default MatrixElements;
