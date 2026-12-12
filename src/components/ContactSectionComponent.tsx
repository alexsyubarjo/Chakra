import * as React from "react";
import { motion } from "framer-motion";
import { AbsoluteCenter, Box, Container, Divider, Flex, FormControl, FormErrorMessage, FormLabel, Grid, GridItem, Input, Text, Textarea } from "@chakra-ui/react";
import { Formik, Form, Field, type FieldAttributes } from "formik";
import { SectionDescription, SectionSubtitle, SectionTitle, ContactCard, PrimaryButton, TerminalWindow } from "@/fragments";
import { contactCardList } from "@/constants";
import { fadeInTransition, staggeredContainer, validateFormSchema } from "@/utils";
import { sendEmail } from "@/services/sendEmail"; // pastikan path yang benar
import SectionLayout from "@/layouts/SectionLayout";
import type { FormInitialValues } from "@/types";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ContactSectionComponent(): React.JSX.Element { 
  const initialValues: FormInitialValues = {
    first_name: "",
    last_name: "",
    email: "",
    subject: "",
    message: "",
  };

  const handleSubmit = async (values: any, { setSubmitting, resetForm }: any) => {
    try {
      await sendEmail(values, { setSubmitting, resetForm });
      toast.success("Message sent successfully!");
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      as="section"
      id="contact"
      paddingY={{ base: "4rem", lg: "6rem" }}
      width="100vw"
    >
      {/* Contact Section Title */}
      <SectionTitle title="Contact" />

      {/* Contact Section Content */}
      <Container
        as={motion.div}
        variants={staggeredContainer(0.1, 0.1)}
        viewport={{ once: true }}
        whileInView="show"
        initial="hidden"
        maxWidth={{ base: "container.lg", xl: "75rem" }}
      >
        {/* Contact Section Subtitle & Description */}
        <Flex
          as={motion.div}
          variants={fadeInTransition("up", "tween", 0.1, 1.1)}
          direction="column"
          rowGap={{ base: 3, lg: 5 }}
        >
          <SectionSubtitle>Say hello</SectionSubtitle>
          <SectionDescription marginTop={3}>Open to work, collaborations and questions. Pick a channel or use the form.</SectionDescription>
        </Flex>

        {/* Contact Section Contact Card Content */}
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
          gap={6}
          marginTop={10}
        >
          {contactCardList.map(
            ({ title, contactVia, contactLink, cardIcon }, index): React.ReactNode => (
              <GridItem
                as={motion.div}
                variants={fadeInTransition("up", "tween", index * 0.25, 1.1)}
                key={`${title} - ${index}`}
              >
                <ContactCard
                  title={title}
                  contactVia={contactVia}
                  contactLink={contactLink}
                  cardIcon={cardIcon}
                />
              </GridItem>
            )
          )}
        </Grid>

        {/* Contact Section Contact Line Divider */}
        <Box
          position="relative"
          marginY={10}
        >
          <Divider borderColor="border" />
          <AbsoluteCenter
            backgroundColor="background"
            paddingX={4}
          >
            <Text fontSize="xs" color="secondary">or</Text>
          </AbsoluteCenter>
        </Box>

        {/* Contact Section Contact Form */}
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          validationSchema={validateFormSchema}
        >
          {({ isSubmitting, isValid }): React.ReactNode => (
            <Form>
              <TerminalWindow
                title="~/contact — new message"
                bodyProps={{ padding: { base: 5, md: 8 } }}
              >
              <Grid
                templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
                gap={6}
              >
                <Field name="first_name">
                  {({ field, form }: FieldAttributes<any>): React.ReactNode => (
                    <FormControl
                      as={motion.div}
                      variants={fadeInTransition("right", "tween", 0.1, 1)}
                      isInvalid={form.errors.first_name && form.touched.first_name}
                      isRequired
                    >
                      <FormLabel fontSize="xs" color="secondary" fontWeight="normal">first name</FormLabel>
                      <Input
                        id="first_name"
                        placeholder="John"
                        borderWidth="1px"
                        paddingY={5}
                        paddingX={4}
                        borderColor="border"
                        backgroundColor="card"
                        focusBorderColor="accent"
                        borderRadius="xl"
                        outline="none"
                        _placeholder={{
                          color: "secondary",
                        }}
                        _hover={{
                          borderColor: "accent",
                        }}
                        _invalid={{
                          borderColor: "red.400",
                          _hover: {
                            borderColor: "red.400",
                          },
                        }}
                        {...field}
                      />
                      <FormErrorMessage>{form.errors.first_name}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>

                <Field name="last_name">
                  {({ field, form }: FieldAttributes<any>): React.ReactNode => (
                    <FormControl
                      as={motion.div}
                      variants={fadeInTransition("left", "tween", 0.2, 1)}
                      isInvalid={form.errors.last_name && form.touched.last_name}
                      isRequired
                    >
                      <FormLabel fontSize="xs" color="secondary" fontWeight="normal">last name</FormLabel>
                      <Input
                        id="last_name"
                        placeholder="Doe"
                        borderWidth="1px"
                        paddingY={5}
                        paddingX={4}
                        borderColor="border"
                        backgroundColor="card"
                        focusBorderColor="accent"
                        borderRadius="xl"
                        _placeholder={{
                          color: "secondary",
                        }}
                        _hover={{
                          borderColor: "accent",
                        }}
                        _invalid={{
                          borderColor: "red.400",
                          _hover: {
                            borderColor: "red.400",
                          },
                        }}
                        {...field}
                      />
                      <FormErrorMessage>{form.errors.last_name}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>

                <Field name="email">
                  {({ field, form }: FieldAttributes<any>): React.ReactNode => (
                    <FormControl
                      as={motion.div}
                      variants={fadeInTransition("right", "tween", 0.1, 1)}
                      isInvalid={form.errors.email && form.touched.email}
                      isRequired
                    >
                      <FormLabel fontSize="xs" color="secondary" fontWeight="normal">email</FormLabel>
                      <Input
                        id="email"
                        placeholder="john@example.com"
                        borderWidth="1px"
                        paddingY={5}
                        paddingX={4}
                        borderColor="border"
                        backgroundColor="card"
                        focusBorderColor="accent"
                        borderRadius="xl"
                        type="email"
                        _placeholder={{
                          color: "secondary",
                        }}
                        _hover={{
                          borderColor: "accent",
                        }}
                        _invalid={{
                          borderColor: "red.400",
                          _hover: {
                            borderColor: "red.400",
                          },
                        }}
                        {...field}
                      />
                      <FormErrorMessage>{form.errors.email}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>

                <Field name="subject">
                  {({ field, form }: FieldAttributes<any>): React.ReactNode => (
                    <FormControl
                      as={motion.div}
                      variants={fadeInTransition("left", "tween", 0.2, 1)}
                      isInvalid={form.errors.subject && form.touched.subject}
                      isRequired
                    >
                      <FormLabel fontSize="xs" color="secondary" fontWeight="normal">subject</FormLabel>
                      <Input
                        id="subject"
                        placeholder="Project enquiry"
                        borderWidth="1px"
                        paddingY={5}
                        paddingX={4}
                        borderColor="border"
                        backgroundColor="card"
                        focusBorderColor="accent"
                        borderRadius="xl"
                        _placeholder={{
                          color: "secondary",
                        }}
                        _hover={{
                          borderColor: "accent",
                        }}
                        _invalid={{
                          borderColor: "red.400",
                          _hover: {
                            borderColor: "red.400",
                          },
                        }}
                        {...field}
                      />
                      <FormErrorMessage>{form.errors.subject}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>

                <Field name="message">
                  {({ field, form }: FieldAttributes<any>): React.ReactNode => (
                    <FormControl
                      as={motion.div}
                      variants={fadeInTransition("right", "tween", 0.1, 1)}
                      isInvalid={form.errors.message && form.touched.message}
                      isRequired
                      gridColumn={{ base: "1 / -1", lg: "span 2" }}
                    >
                      <FormLabel fontSize="xs" color="secondary" fontWeight="normal">message</FormLabel>
                      <Textarea
                        id="message"
                        placeholder="What are you working on?"
                        borderWidth="1px"
                        paddingY={5}
                        paddingX={4}
                        borderColor="border"
                        backgroundColor="card"
                        focusBorderColor="accent"
                        borderRadius="xl"
                        minHeight="10rem"
                        _placeholder={{
                          color: "secondary",
                        }}
                        _hover={{
                          borderColor: "accent",
                        }}
                        _invalid={{
                          borderColor: "red.400",
                          _hover: {
                            borderColor: "red.400",
                          },
                        }}
                        {...field}
                      />
                      <FormErrorMessage>{form.errors.message}</FormErrorMessage>
                    </FormControl>
                  )}
                </Field>
              </Grid>

              <Flex
                justifyContent="flex-start"
                marginTop={8}
                as={motion.div}
                variants={fadeInTransition("up", "tween", 0.2, 1)}
              >
                <PrimaryButton
                  type="submit"
                  variant="solid"
                  paddingX={8}
                  isLoading={isSubmitting}
                  isDisabled={!isValid || isSubmitting}
                >
                  send message
                </PrimaryButton>
              </Flex>
              </TerminalWindow>
            </Form>
          )}
        </Formik>
      </Container>

      {/* Toast Container for notifications */}
      <ToastContainer />
    </Box>
  );
}

export default ContactSectionComponent;
