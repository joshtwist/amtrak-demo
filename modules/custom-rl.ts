import {
  CustomRateLimitDetails,
  ZuploRequest,
  ZuploContext,
} from "@zuplo/runtime";


export function rateLimitKey(
  request: ZuploRequest,
  context: ZuploContext,
  policyName: string,
): CustomRateLimitDetails | undefined {

  context.log.info(request.headers.get("x-amtrak"));
  
    return {
      key: request.headers.get("x-amtrak"),
      requestsAllowed: 2,
      timeWindowMinutes: 1,
    };

}