// src/components/CourseModal.tsx
"use client";

import { Form, Input, InputNumber, Modal, Select, Slider } from "antd";
import {
  CourseCategory,
  CourseStatus,
  CreateCourseInput,
} from "@/types/course";

interface CourseModalProps {
  open: boolean;
  submitting: boolean;
  onCancel: () => void;
  onSubmit: (values: CreateCourseInput) => Promise<void>;
}

interface CourseFormValues {
  code: string;
  title: string;
  category: CourseCategory;
  progress: number;
  status: CourseStatus;
  weeklyHours: number;
  notes?: string;
  resourcesText?: string;
}

const CATEGORIES: CourseCategory[] = [
  "Algoritma & Veri Yapıları",
  "Sistem & Donanım",
  "Veritabanı",
  "Web & Yazılım Mühendisliği",
];

const STATUSES: CourseStatus[] = ["Planlandı", "Devam Ediyor", "Tamamlandı"];

export function CourseModal({
  open,
  submitting,
  onCancel,
  onSubmit,
}: CourseModalProps) {
  const [form] = Form.useForm<CourseFormValues>();

  const handleFinish = async (values: CourseFormValues) => {
    const resources = values.resourcesText
      ? values.resourcesText
          .split(",")
          .map((r) => r.trim())
          .filter(Boolean)
      : [];

    await onSubmit({
      code: values.code,
      title: values.title,
      category: values.category,
      progress: values.progress ?? 0,
      status: values.status,
      weeklyHours: values.weeklyHours ?? 4,
      notes: values.notes ?? "",
      resources,
    });

    form.resetFields();
  };

  return (
    <Modal
      title="Yeni Mühendislik Dersi Ekle"
      open={open}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={() => form.submit()}
      okText="Dersi Kaydet"
      cancelText="Vazgeç"
      confirmLoading={submitting}
      destroyOnHidden
    >
      <Form<CourseFormValues>
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          category: "Web & Yazılım Mühendisliği",
          status: "Devam Ediyor",
          progress: 20,
          weeklyHours: 4,
        }}
        className="mt-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Form.Item
            label="Ders Kodu"
            name="code"
            rules={[
              { required: true, message: "Ders kodu zorunludur" },
              { min: 3, message: "En az 3 karakter girin" },
            ]}
          >
            <Input placeholder="Örn: BLM307" />
          </Form.Item>

          <Form.Item
            label="Ders Adı"
            name="title"
            className="sm:col-span-2"
            rules={[
              { required: true, message: "Ders adı zorunludur" },
              { min: 3, message: "En az 3 karakter girin" },
            ]}
          >
            <Input placeholder="Örn: İşletim Sistemleri" />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Form.Item
            label="Kategori"
            name="category"
            rules={[{ required: true, message: "Kategori seçin" }]}
          >
            <Select
              options={CATEGORIES.map((cat) => ({ label: cat, value: cat }))}
            />
          </Form.Item>

          <Form.Item
            label="Durum"
            name="status"
            rules={[{ required: true, message: "Durum seçin" }]}
          >
            <Select
              options={STATUSES.map((st) => ({ label: st, value: st }))}
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Form.Item label="İlerleme Yüzdesi (%)" name="progress">
            <Slider min={0} max={100} />
          </Form.Item>

          <Form.Item label="Haftalık Hedef (Saat)" name="weeklyHours">
            <InputNumber min={1} max={40} className="w-full" />
          </Form.Item>
        </div>

        <Form.Item label="Çalışma Notları" name="notes">
          <Input.TextArea
            rows={3}
            placeholder="Konu başlıkları, sınav notları veya özet..."
          />
        </Form.Item>

        <Form.Item
          label="Kaynaklar (Virgülle ayırın)"
          name="resources"
          hidden
        />
        <Form.Item label="Kaynaklar (Virgülle ayırın)" name="resourcesText">
          <Input placeholder="Örn: Ders Slaytları, Silberschatz Kitabı" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
