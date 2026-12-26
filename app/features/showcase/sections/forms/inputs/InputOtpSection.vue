<script setup lang="ts">
import { ref } from "vue";
import { REGEXP_ONLY_DIGITS } from "vue-input-otp";
import { toast } from "vue-sonner";

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const code = ref("");
const wrongCode = ref("0000");
</script>

<template>
  <ShowcaseSection
    id="input-otp"
    title="Input OTP"
    description="칸이 나뉜 인증 코드 입력. maxlength와 슬롯 수를 맞추고, pattern으로 입력 글자를 제한합니다."
  >
    <DemoRow label="6자리 · 구분선 · 숫자만 (v-model)">
      <InputOTP
        v-model="code"
        :maxlength="6"
        :pattern="REGEXP_ONLY_DIGITS"
        aria-label="초대 코드"
        @complete="(value) => toast.success(`스터디 그룹 초대 코드 ${value}를 확인했어요.`)"
      >
        <InputOTPGroup>
          <InputOTPSlot :index="0" />
          <InputOTPSlot :index="1" />
          <InputOTPSlot :index="2" />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot :index="3" />
          <InputOTPSlot :index="4" />
          <InputOTPSlot :index="5" />
        </InputOTPGroup>
      </InputOTP>
      <span class="text-sm text-muted-foreground tabular-nums">
        {{ code.length < 6 ? `${code.length}/6 입력` : "입력 완료" }}
      </span>
    </DemoRow>
    <DemoRow label="4자리 · 한 그룹">
      <InputOTP :maxlength="4" aria-label="확인 코드">
        <InputOTPGroup>
          <InputOTPSlot v-for="i in 4" :key="i" :index="i - 1" />
        </InputOTPGroup>
      </InputOTP>
    </DemoRow>
    <DemoRow label="disabled / aria-invalid">
      <InputOTP :maxlength="4" disabled default-value="1234" aria-label="확인 코드 (비활성)">
        <InputOTPGroup>
          <InputOTPSlot v-for="i in 4" :key="i" :index="i - 1" />
        </InputOTPGroup>
      </InputOTP>
      <div class="grid gap-2">
        <InputOTP v-model="wrongCode" :maxlength="4" aria-label="확인 코드 (오류)">
          <InputOTPGroup>
            <InputOTPSlot v-for="i in 4" :key="i" :index="i - 1" aria-invalid="true" />
          </InputOTPGroup>
        </InputOTP>
        <p class="text-sm text-destructive">코드가 맞지 않아요. 다시 입력해 주세요.</p>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
